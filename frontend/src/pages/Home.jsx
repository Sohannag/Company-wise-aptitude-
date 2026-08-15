import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TestCard } from '../components/TestCard';
import { useAuth } from '../context/AuthContext';
import { questionAPI } from '../services/api';
import { 
  Zap, 
  Award, 
  BarChart3, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  Briefcase,
  Compass,
  Cpu, 
  Layers, 
  GraduationCap,
  Brain,
  AlertCircle,
  FileSpreadsheet,
  Flame,
  Check
} from 'lucide-react';

export const Home = ({ onOpenCheatsheet }) => {
  const { isAuthenticated, user, loginAsDemo } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalQuestions: 36, categories: { quant: 12, logical: 12, verbal: 12 } });

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await questionAPI.getQuestionStats();
        if (res.data.success) {
          setStats(res.data.data);
        }
      } catch (err) {
        console.error('Error loading question stats:', err);
      }
    };
    loadStats();
  }, []);

  const companyMocks = [
    {
      title: 'TCS NQT National Mock',
      subtitle: 'Numerical Ability, Reasoning and Verbal sections modeled after the actual TCS Ninja & Prime assessment pattern.',
      company: 'TCS',
      category: 'mixed',
      questionCount: 10,
      durationMinutes: 10,
      difficulty: 'medium',
      packageInfo: '3.36 - 9.0 LPA',
      tags: ['Ninja & Prime', 'Numerical Ability', 'Verbal Reasoning'],
    },
    {
      title: 'Infosys Specialist Programmer Test',
      subtitle: 'Higher-order reasoning, mathematical logic and verbal questions aligned with Infosys campus hiring.',
      company: 'Infosys',
      category: 'mixed',
      questionCount: 10,
      durationMinutes: 10,
      difficulty: 'medium',
      packageInfo: '3.6 - 9.5 LPA',
      tags: ['System Engineer', 'Specialist Programmer', 'Puzzles'],
    },
    {
      title: 'Wipro Elite NLTH Test',
      subtitle: 'Time & work speed calculations, logical sequences and basic grammar tested in Wipro national recruitment.',
      company: 'Wipro',
      category: 'mixed',
      questionCount: 10,
      durationMinutes: 10,
      difficulty: 'easy',
      packageInfo: '3.5 - 6.5 LPA',
      tags: ['Elite NLTH', 'Quantitative Speed', 'Grammar'],
    },
    {
      title: 'Accenture Cognitive Assessment',
      subtitle: 'Critical reasoning, abstract flowcharts, attention to detail and vocabulary tested in Accenture Round 1.',
      company: 'Accenture',
      category: 'mixed',
      questionCount: 10,
      durationMinutes: 10,
      difficulty: 'medium',
      packageInfo: '4.5 - 8.5 LPA',
      tags: ['Cognitive Round', 'Critical Thinking', 'English'],
    },
    {
      title: 'Cognizant GenC Elevate Mock',
      subtitle: 'Analytical problem solving, data sufficiency and verbal comprehension for Cognizant recruitment.',
      company: 'Cognizant',
      category: 'mixed',
      questionCount: 10,
      durationMinutes: 10,
      difficulty: 'medium',
      packageInfo: '4.0 - 6.75 LPA',
      tags: ['GenC Elevate', 'Data Analysis', 'Vocabulary'],
    },
  ];

  const categoryCards = [
    {
      title: 'Quantitative Aptitude',
      category: 'quant',
      count: stats.categories?.quant || 12,
      desc: 'Time & Work, Speed & Distance, Profit/Loss, Simple & Compound Interest, Permutations, Probability.',
      icon: Cpu,
      color: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
    },
    {
      title: 'Logical Reasoning',
      category: 'logical',
      count: stats.categories?.logical || 12,
      desc: 'Blood Relations, Seating Arrangements, Coding-Decoding, Number Series, Syllogisms, Clock Angles.',
      icon: Brain,
      color: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
    },
    {
      title: 'Verbal Ability',
      category: 'verbal',
      count: stats.categories?.verbal || 12,
      desc: 'Sentence Error Spotting, Synonyms/Antonyms, Prepositions, Voice & Grammar Rules.',
      icon: GraduationCap,
      color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
    },
  ];

  return (
    <div className="space-y-12 pb-12">
      
      {/* Student Hero Header Banner */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6 sm:p-10 shadow-lg">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          
          <div className="space-y-4 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 text-orange-400 fill-current" />
              <span>Campus Placement Season 2026</span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-snug">
              Crack Campus Aptitude Tests for Top Tech Recruiters
            </h1>

            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Timed mock tests mapped to recent exam patterns for <strong>TCS NQT</strong>, <strong>Infosys</strong>, <strong>Wipro</strong>, and <strong>Accenture</strong>. Includes rough scratchpad calculations, instant sectional breakdown, and step-by-step mathematical reasoning.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/test/start?company=TCS&count=10&duration=10"
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow transition active:scale-95 flex items-center gap-2"
              >
                <Zap className="w-4 h-4" />
                <span>Start 10-Min TCS Mock</span>
              </Link>

              <Link
                to="/practice"
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-semibold transition flex items-center gap-2"
              >
                <Compass className="w-3.5 h-3.5 text-indigo-400" />
                <span>Build Custom Test</span>
              </Link>

              {onOpenCheatsheet && (
                <button
                  onClick={onOpenCheatsheet}
                  className="px-3.5 py-2.5 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-300 text-xs font-semibold transition flex items-center gap-1.5"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Formula Sheet</span>
                </button>
              )}
            </div>
          </div>

          {/* Quick Student Prep Checklist */}
          <div className="w-full lg:w-80 rounded-xl bg-slate-950/80 border border-slate-800 p-4 space-y-3 shadow-md">
            <div className="flex justify-between items-center pb-2 border-b border-slate-800 text-xs font-bold text-slate-200">
              <span>Today's Placement Target</span>
              <span className="text-[11px] text-emerald-400 font-mono">1/3 Done</span>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center space-x-2.5 text-slate-300">
                <div className="w-4 h-4 rounded bg-emerald-500/20 text-emerald-400 flex items-center justify-center text-[10px] font-bold">
                  ✓
                </div>
                <span className="line-through text-slate-500">Solved Daily Quantitative Warmup</span>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-200">
                <div className="w-4 h-4 rounded border border-slate-700 flex items-center justify-center text-[10px]">
                </div>
                <span>Take 1 Timed TCS NQT Mock Test</span>
              </div>
              <div className="flex items-center space-x-2.5 text-slate-200">
                <div className="w-4 h-4 rounded border border-slate-700 flex items-center justify-center text-[10px]">
                </div>
                <span>Review Speed & Distance Shortcuts</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 text-center">
              Target Cutoff: <strong>70%+ for Technical Round Call</strong>
            </div>
          </div>

        </div>
      </section>

      {/* Company Placement Mocks Section */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 pb-1 border-b border-slate-800">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-indigo-400" />
              <span>Recruiter Exam Patterns</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Practice exact aptitude formats requested by mass recruiters and premium IT firms.
            </p>
          </div>

          <Link
            to="/practice"
            className="text-xs font-semibold text-indigo-400 hover:text-indigo-300 transition inline-flex items-center gap-1"
          >
            <span>Custom Mock Builder</span>
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {companyMocks.map((mock) => (
            <TestCard key={mock.title} {...mock} />
          ))}
        </div>
      </section>

      {/* Category Sectional Tracks */}
      <section className="space-y-4">
        <div className="pb-1 border-b border-slate-800">
          <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <Layers className="w-4 h-4 text-purple-400" />
            <span>Sectional Practice Tracks</span>
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Target specific sections to improve speed and solve accuracy bottlenecks.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {categoryCards.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.title}
                className="rounded-2xl bg-slate-900/80 border border-slate-800 p-5 flex flex-col justify-between hover:border-slate-700 transition shadow-sm space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className={`p-2.5 rounded-xl ${cat.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-mono font-semibold px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                      {cat.count} Questions
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-white mb-1.5">
                    {cat.title}
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {cat.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <Link
                    to={`/questions?category=${cat.category}`}
                    className="text-xs font-medium text-slate-400 hover:text-white transition"
                  >
                    Question Bank
                  </Link>
                  <Link
                    to={`/test/start?category=${cat.category}&count=10&duration=10`}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
                  >
                    <span>Start Track</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Practical Placement Tips & Strategy */}
      <section className="rounded-2xl bg-slate-900/50 border border-slate-800 p-6 space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-amber-400" />
          <span>Placement Exam Strategy: Tips from Candidates Placed in 2025</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-300">
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-indigo-300">1. Eliminate Obvious Wrong Choices</span>
            <p className="text-slate-400 leading-normal">
              In Quantitative & Syllogism questions, check the unit digit or odd/even parity first to eliminate 2 options immediately.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-indigo-300">2. Time Budgeting</span>
            <p className="text-slate-400 leading-normal">
              Spend no more than 60 seconds on single aptitude MCQs. If stuck, Mark for Review and move ahead to secure easy marks.
            </p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
            <span className="font-bold text-indigo-300">3. Sectional Cutoffs</span>
            <p className="text-slate-400 leading-normal">
              Most mass recruiters require at least 50-60% in EVERY section (Quant, Logical, and Verbal) to qualify for technical interviews.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
};
