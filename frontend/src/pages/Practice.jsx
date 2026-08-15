import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Compass, Play, Sparkles, Sliders, Clock, HelpCircle, Layers, Building2 } from 'lucide-react';

export const Practice = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState('all');
  const [category, setCategory] = useState('all');
  const [difficulty, setDifficulty] = useState('all');
  const [questionCount, setQuestionCount] = useState(10);
  const [durationMinutes, setDurationMinutes] = useState(10);

  const companies = [
    { id: 'all', label: 'All Companies / Mixed Mocks' },
    { id: 'TCS', label: 'TCS (Tata Consultancy Services)' },
    { id: 'Infosys', label: 'Infosys' },
    { id: 'Wipro', label: 'Wipro NLTH' },
    { id: 'Accenture', label: 'Accenture' },
    { id: 'Cognizant', label: 'Cognizant (GenC)' },
  ];

  const categories = [
    { id: 'all', label: 'All Sections (Mixed Full Mock)', desc: 'Balanced mix of Quant, Logical, and Verbal' },
    { id: 'quant', label: 'Quantitative Aptitude', desc: 'Speed math, time & work, equations, probability' },
    { id: 'logical', label: 'Logical Reasoning', desc: 'Blood relations, seating, syllogisms, series' },
    { id: 'verbal', label: 'Verbal Ability', desc: 'Grammar correction, vocabulary, comprehension' },
  ];

  const difficulties = [
    { id: 'all', label: 'Mixed Difficulty' },
    { id: 'easy', label: 'Easy (Speed Booster)' },
    { id: 'medium', label: 'Medium (Standard Placement)' },
    { id: 'hard', label: 'Hard (Advanced Problem Solving)' },
  ];

  const handleLaunchTest = (e) => {
    e.preventDefault();
    navigate(
      `/test/start?company=${encodeURIComponent(company)}&category=${encodeURIComponent(category)}&difficulty=${encodeURIComponent(difficulty)}&count=${questionCount}&duration=${durationMinutes}`
    );
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold">
          <Sliders className="w-3.5 h-3.5" />
          <span>Custom Mock Creator</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
          Configure Your Practice Session
        </h1>
        <p className="text-sm text-slate-400 max-w-xl mx-auto">
          Tailor your aptitude mock test by target recruiter, specific topics, difficulty level, and custom time limits.
        </p>
      </div>

      {/* Configuration Form */}
      <form onSubmit={handleLaunchTest} className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-10 shadow-2xl space-y-8">
        
        {/* 1. Target Company */}
        <div className="space-y-3">
          <label className="flex items-center space-x-2 text-sm font-bold text-white">
            <Building2 className="w-4 h-4 text-indigo-400" />
            <span>Select Target Recruiter Pattern</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {companies.map((c) => (
              <button
                type="button"
                key={c.id}
                onClick={() => setCompany(c.id)}
                className={`p-3 rounded-xl text-xs font-medium text-left border transition-all ${
                  company === c.id
                    ? 'bg-indigo-600/20 border-indigo-500 text-indigo-300 font-bold shadow-sm'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700 hover:bg-slate-950'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2. Category Selection */}
        <div className="space-y-3">
          <label className="flex items-center space-x-2 text-sm font-bold text-white">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Select Aptitude Section</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat.id}
                onClick={() => setCategory(cat.id)}
                className={`p-4 rounded-xl text-left border transition-all ${
                  category === cat.id
                    ? 'bg-purple-600/20 border-purple-500 text-purple-200 shadow-sm'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                <div className="font-bold text-xs text-white">{cat.label}</div>
                <div className="text-[11px] text-slate-400 mt-1">{cat.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Difficulty */}
        <div className="space-y-3">
          <label className="flex items-center space-x-2 text-sm font-bold text-white">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>Difficulty Level</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {difficulties.map((d) => (
              <button
                type="button"
                key={d.id}
                onClick={() => setDifficulty(d.id)}
                className={`p-3 rounded-xl text-xs font-semibold text-center border transition-all ${
                  difficulty === d.id
                    ? 'bg-emerald-600/20 border-emerald-500 text-emerald-300'
                    : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-700'
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. Question Count & Duration */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 border-t border-slate-800">
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>Number of Questions</span>
              <span className="text-indigo-400 font-mono text-sm">{questionCount} Questions</span>
            </label>
            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={questionCount}
              onChange={(e) => setQuestionCount(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>5 Qs</span>
              <span>10 Qs</span>
              <span>15 Qs</span>
              <span>20 Qs</span>
              <span>30 Qs</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 flex items-center justify-between">
              <span>Test Duration Limit</span>
              <span className="text-amber-400 font-mono text-sm">{durationMinutes} Minutes</span>
            </label>
            <input
              type="range"
              min="5"
              max="30"
              step="5"
              value={durationMinutes}
              onChange={(e) => setDurationMinutes(Number(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
            />
            <div className="flex justify-between text-[10px] text-slate-500">
              <span>5 Mins</span>
              <span>10 Mins</span>
              <span>15 Mins</span>
              <span>20 Mins</span>
              <span>30 Mins</span>
            </div>
          </div>
        </div>

        {/* Summary Card & Launch Button */}
        <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-300 space-y-0.5 text-center sm:text-left">
            <div>
              Target: <strong className="text-white">{company === 'all' ? 'All Recruiters' : company}</strong> | Category: <strong className="text-white">{category.toUpperCase()}</strong>
            </div>
            <div className="text-slate-400">
              Format: <strong>{questionCount} Questions</strong> in <strong>{durationMinutes} Minutes</strong> ({Math.round((durationMinutes * 60) / questionCount)}s per question)
            </div>
          </div>

          <button
            type="submit"
            className="w-full sm:w-auto px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-sm shadow-lg shadow-indigo-600/30 transition transform hover:-translate-y-0.5 active:scale-95 flex items-center justify-center gap-2"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Launch Mock Test</span>
          </button>
        </div>

      </form>
    </div>
  );
};
