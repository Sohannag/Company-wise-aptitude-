import mongoose from 'mongoose';

let isMongooseConnected = false;

export const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/placement_prep';
    
    // Quick probe to see if local MongoDB is listening
    try {
      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 1500,
      });
      console.log(`[MongoDB] Connected successfully to: ${conn.connection.host}`);
      isMongooseConnected = true;
      return conn;
    } catch (localErr) {
      console.log(`[Database Notice] MongoDB server not active on localhost:27017 (${localErr.message}).`);
      console.log(`[Database Notice] Running with built-in persistent document store (Zero-Config mode).`);
      isMongooseConnected = false;
      return null;
    }
  } catch (error) {
    console.error(`Database connection notice: ${error.message}`);
    isMongooseConnected = false;
    return null;
  }
};

export const getIsMongooseConnected = () => isMongooseConnected;

export const disconnectDB = async () => {
  if (isMongooseConnected) {
    await mongoose.disconnect();
  }
};
