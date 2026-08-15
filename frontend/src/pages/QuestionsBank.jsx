import React, { useState, useEffect } from 'react';
import { questionAPI } from '../services/api';
import { BookOpen, Search, Filter, Sparkles, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';

export const QuestionsBank = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [company, setCompany] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [search, setSearch] = useState('');
  const [expandedId, setExpandedId] = useState(null);

  useEffect(() => {
    const fetchQuestions = async () => {
      setLoading(true);
      try {
        const res = await questionAPI.getQuestions({
          category,
          company,
          difficulty,
          search,
          limit: 60,
        });
        if (res.data.success) {
          setQuestions(res.data.data);
        }
      } catch (err) {
        console.error('Error fetching question bank:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [category, company, difficulty, search]);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Comprehensive Question Explorer</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Aptitude Question Bank
        </h1>
        <p className="text-xs text-slate-400 max-w-xl mx-auto">
          Explore all 35+ placement questions, practice concepts, and master step-by-step mathematical reasoning.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 sm:p-5 shadow-lg space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          
          {/* Search Input */}
          <div className="relative sm:col-span-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search concepts, keywords..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Categories</option>
              <option value="quant">Quantitative Aptitude</option>
              <option value="logical">Logical Reasoning</option>
              <option value="verbal">Verbal Ability</option>
            </select>
          </div>

          {/* Company Filter */}
          <div>
            <select
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Companies</option>
              <option value="TCS">TCS</option>
              <option value="Infosys">Infosys</option>
              <option value="Wipro">Wipro</option>
              <option value="Accenture">Accenture</option>
              <option value="Cognizant">Cognizant</option>
            </select>
          </div>

          {/* Difficulty Filter */}
          <div>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
            >
              <option value="all">All Difficulties</option>
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

        </div>

        <div className="flex justify-between items-center text-xs text-slate-400 pt-1 border-t border-slate-800/80">
          <span>Found <strong>{questions.length}</strong> matching questions</span>
          <button
            onClick={() => { setCategory('all'); setCompany('all'); setDifficulty('all'); setSearch(''); }}
            className="text-indigo-400 hover:underline"
          >
            Reset Filters
          </button>
        </div>
      </div>

      {/* Questions List */}
      {loading ? (
        <div className="py-16 text-center space-y-3">
          <div className="w-8 h-8 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <div className="text-xs text-slate-400">Loading questions...</div>
        </div>
      ) : questions.length === 0 ? (
        <div className="py-16 text-center text-xs text-slate-500">
          No questions matched your filter criteria.
        </div>
      ) : (
        <div className="space-y-4">
          {questions.map((q, idx) => {
            const isExpanded = expandedId === q._id;
            const optionLetters = ['A', 'B', 'C', 'D', 'E'];

            return (
              <div
                key={q._id}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 shadow-lg space-y-4 hover:border-slate-700 transition"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-slate-400">#{idx + 1}</span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300 capitalize">
                      {q.category}
                    </span>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-indigo-950 text-indigo-300 border border-indigo-800">
                      {q.difficulty}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5">
                    {q.companyTags?.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Question Text */}
                <p className="text-sm font-medium text-white whitespace-pre-line leading-relaxed">
                  {q.text}
                </p>

                {/* Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {q.options?.map((opt, optIdx) => (
                    <div
                      key={optIdx}
                      className={`p-2.5 rounded-xl border text-xs flex items-center justify-between ${
                        isExpanded && optIdx === q.correctAnswer
                          ? 'bg-emerald-950/40 border-emerald-500/80 text-emerald-200 font-semibold'
                          : 'bg-slate-950/60 border-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-bold text-slate-400">{optionLetters[optIdx]}.</span>
                        <span>{opt}</span>
                      </div>
                      {isExpanded && optIdx === q.correctAnswer && (
                        <span className="text-[10px] text-emerald-400 font-bold uppercase">✓ Correct</span>
                      )}
                    </div>
                  ))}
                </div>

                {/* Toggle Solution */}
                <div className="pt-2 flex justify-between items-center border-t border-slate-800/80">
                  <button
                    onClick={() => toggleExpand(q._id)}
                    className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 flex items-center gap-1"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{isExpanded ? 'Hide Solution' : 'View Step-by-Step Solution'}</span>
                  </button>

                  <span className="text-[10px] text-slate-500">Placement Preparation</span>
                </div>

                {/* Expanded Solution */}
                {isExpanded && (
                  <div className="p-4 rounded-xl bg-indigo-950/30 border border-indigo-800/50 space-y-1.5 animate-fade-in">
                    <div className="text-xs font-bold text-indigo-300 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                      <span>Mathematical Solution & Detailed Logic:</span>
                    </div>
                    <p className="text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                      {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
