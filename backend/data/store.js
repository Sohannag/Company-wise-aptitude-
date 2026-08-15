import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import crypto from 'crypto';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'local_db.json');

// Ensure database file exists
const initialData = {
  users: [],
  questions: [],
  testattempts: [],
};

const readDB = () => {
  try {
    if (!fs.existsSync(DB_PATH)) {
      fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2));
      return { ...initialData };
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (err) {
    console.error('Error reading local db file:', err);
    return { ...initialData };
  }
};

const writeDB = (data) => {
  try {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
  } catch (err) {
    console.error('Error writing local db file:', err);
  }
};

// Generate MongoDB-compatible 24-character hex ObjectId
export const generateId = () => {
  return crypto.randomBytes(12).toString('hex');
};

class QueryHelper {
  constructor(promiseExecutor) {
    this.promise = new Promise(promiseExecutor);
  }

  select(fields) {
    // Chainable select
    return this;
  }

  sort(sortCriteria) {
    const prevPromise = this.promise;
    this.promise = prevPromise.then(items => {
      if (!Array.isArray(items) || !sortCriteria) return items;
      const [field, order] = Object.entries(sortCriteria)[0] || ['completedAt', -1];
      return [...items].sort((a, b) => {
        const valA = new Date(a[field]).getTime() || a[field];
        const valB = new Date(b[field]).getTime() || b[field];
        return order === -1 ? (valB > valA ? 1 : -1) : (valA > valB ? 1 : -1);
      });
    });
    return this;
  }

  skip(n) {
    const prevPromise = this.promise;
    this.promise = prevPromise.then(items => {
      if (!Array.isArray(items)) return items;
      return items.slice(n);
    });
    return this;
  }

  limit(n) {
    const prevPromise = this.promise;
    this.promise = prevPromise.then(items => {
      if (!Array.isArray(items)) return items;
      return items.slice(0, n);
    });
    return this;
  }

  populate(field) {
    const prevPromise = this.promise;
    this.promise = prevPromise.then(item => {
      if (item && item.questions && Array.isArray(item.questions)) {
        const db = readDB();
        const allQuestions = db.questions || [];
        const questionMap = new Map(allQuestions.map(q => [q._id.toString(), q]));
        item.questions = item.questions.map(qId => questionMap.get(qId.toString()) || qId);
      }
      return item;
    });
    return this;
  }

  then(resolve, reject) {
    return this.promise.then(resolve, reject);
  }

  catch(reject) {
    return this.promise.catch(reject);
  }
}

export class DocumentStore {
  constructor(collectionName) {
    this.collectionName = collectionName.toLowerCase();
  }

  getCollection() {
    const db = readDB();
    if (!db[this.collectionName]) {
      db[this.collectionName] = [];
      writeDB(db);
    }
    return db[this.collectionName];
  }

  saveCollection(items) {
    const db = readDB();
    db[this.collectionName] = items;
    writeDB(db);
  }

  async countDocuments(query = {}) {
    const items = await this.find(query);
    return items.length;
  }

  async distinct(field) {
    const items = this.getCollection();
    const values = new Set();
    items.forEach(item => {
      if (Array.isArray(item[field])) {
        item[field].forEach(v => values.add(v));
      } else if (item[field] !== undefined) {
        values.add(item[field]);
      }
    });
    return Array.from(values);
  }

  matchesQuery(item, query = {}) {
    for (const [key, condition] of Object.entries(query)) {
      if (key === '_id') {
        const itemStr = item._id?.toString();
        if (typeof condition === 'object' && condition !== null) {
          if (condition.$in) {
            const inList = condition.$in.map(id => id.toString());
            if (!inList.includes(itemStr)) return false;
          }
          if (condition.$nin) {
            const ninList = condition.$nin.map(id => id.toString());
            if (ninList.includes(itemStr)) return false;
          }
        } else if (itemStr !== condition?.toString()) {
          return false;
        }
      } else if (key === '$or' && Array.isArray(condition)) {
        const anyMatch = condition.some(subQuery => this.matchesQuery(item, subQuery));
        if (!anyMatch) return false;
      } else if (key === 'companyTags' && typeof condition === 'object' && condition.$regex) {
        const regex = condition.$regex instanceof RegExp ? condition.$regex : new RegExp(condition.$regex);
        const tags = item.companyTags || [];
        const hasTag = tags.some(t => regex.test(t));
        if (!hasTag) return false;
      } else if (typeof condition === 'object' && condition !== null && condition.$regex) {
        const regex = new RegExp(condition.$regex, condition.$options || 'i');
        const val = item[key];
        if (!val || !regex.test(String(val))) return false;
      } else if (typeof condition === 'object' && condition !== null && condition.$in) {
        const itemVal = item[key]?.toString();
        if (!condition.$in.map(v => v?.toString()).includes(itemVal)) return false;
      } else {
        if (item[key]?.toString() !== condition?.toString()) return false;
      }
    }
    return true;
  }

  find(query = {}) {
    return new QueryHelper((resolve) => {
      const items = this.getCollection();
      const filtered = items.filter(item => this.matchesQuery(item, query));
      resolve(filtered.map(item => this.decorateItem(item)));
    });
  }

  findOne(query = {}) {
    return new QueryHelper((resolve) => {
      const items = this.getCollection();
      const item = items.find(i => this.matchesQuery(i, query));
      resolve(item ? this.decorateItem(item) : null);
    });
  }

  findById(id) {
    return new QueryHelper((resolve) => {
      if (!id) return resolve(null);
      const strId = id.toString();
      const item = this.getCollection().find(i => i._id?.toString() === strId);
      resolve(item ? this.decorateItem(item) : null);
    });
  }

  async create(data) {
    const items = this.getCollection();
    const newItem = {
      _id: generateId(),
      createdAt: new Date(),
      ...data,
    };

    if (this.collectionName === 'users' && newItem.password && !newItem.password.startsWith('$2a$') && !newItem.password.startsWith('$2b$')) {
      const salt = await bcrypt.genSalt(10);
      newItem.password = await bcrypt.hash(newItem.password, salt);
    }

    items.push(newItem);
    this.saveCollection(items);
    return this.decorateItem(newItem);
  }

  async insertMany(dataArray) {
    const items = this.getCollection();
    const inserted = [];
    for (const data of dataArray) {
      const newItem = {
        _id: generateId(),
        createdAt: new Date(),
        ...data,
      };
      items.push(newItem);
      inserted.push(this.decorateItem(newItem));
    }
    this.saveCollection(items);
    return inserted;
  }

  async deleteMany(query = {}) {
    if (Object.keys(query).length === 0) {
      this.saveCollection([]);
      return { deletedCount: 0 };
    }
    const items = this.getCollection();
    const remaining = items.filter(item => !this.matchesQuery(item, query));
    const deletedCount = items.length - remaining.length;
    this.saveCollection(remaining);
    return { deletedCount };
  }

  async aggregate(pipeline = []) {
    let items = [...this.getCollection()];
    for (const stage of pipeline) {
      if (stage.$match) {
        items = items.filter(item => this.matchesQuery(item, stage.$match));
      }
      if (stage.$sample && stage.$sample.size) {
        items = items.sort(() => 0.5 - Math.random()).slice(0, stage.$sample.size);
      }
    }
    return items.map(item => this.decorateItem(item));
  }

  decorateItem(item) {
    const decorated = { ...item };
    decorated.toObject = () => ({ ...item });
    if (this.collectionName === 'users') {
      decorated.matchPassword = async function (enteredPassword) {
        return await bcrypt.compare(enteredPassword, item.password);
      };
    }
    return decorated;
  }
}

export const localUserStore = new DocumentStore('users');
export const localQuestionStore = new DocumentStore('questions');
export const localTestAttemptStore = new DocumentStore('testattempts');
