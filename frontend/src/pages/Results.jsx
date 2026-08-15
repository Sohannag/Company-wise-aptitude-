import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { testAPI } from '../services/api';
import { 
  Award, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  Clock, 
  BarChart3, 
  RotateCcw, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Zap,
  BookOpen,
  Briefcase,
  TrendingUp,
  Target
} from 'lucide-react';

export const Results = ({ onOpenCheatsheet }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedSolutions, setExpandedSolutions] = useState({});

  useEffect(() => {
    const fetchResult = async () => {
      setLoading(true);
      try {
        const cached = sessionStorage.getItem(`attempt_${id}`);
        if (cached) {
          const parsed = JSON.parse(cached);
          setResult(parsed);
          triggerCelebration(parsed.accuracy);
        } else {
          const res = await testAPI.getAttemptById(id);
          if (res.data.success) {
            setResult(res.data.data);
            triggerCelebration(res.data.data.accuracy);
          }
        }
      } catch (err) {
        console.error('Failed to load results:', err);
        setError('Could not retrieve results.');
      } finally {
        setLoading(false);
      }
    };

    fetchResult();
  }, [id]);

  const triggerCelebration = (accuracy) => {
    if (accuracy >= 70) {
      confetti({
        particleCount: 60,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#6366f1', '#10b981', '#f59e0b'],
      });
    }
  };

  const toggleExpand = (idx) => {
    setExpandedSolutions((prev) => ({
      ...prev,
      [idx]: !prev[idx],
    }));
  };

  const expandAll = () => {
    const all = {};
    result?.solutions?.forEach((_, idx) => {
      all[idx] = true;
    });
    setExpandedSolutions(all);
  };

  const collapseAll = () => {
    setExpandedSolutions({});
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-3">
        <div className="w-10 h-10 border-3 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-xs font-semibold text-slate-300">Evaluating Test Results & Sectional Cutoffs...</div>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="max-w-md mx-auto text-center py-16 space-y-4">
        <div className="p-4 rounded-2xl bg-rose-950/40 border border-rose-800/80 text-rose-300 text-xs">
          {error || 'Results not found.'}
        </div>
        <button
          onClick={() => navigate('/')}
          className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
        >
          Return to Home
        </button>
      </div>
    );
  }

  const {
    title,
    company,
    score,
    maxScore,
    accuracy,
    totalQuestions,
    correctCount,
    incorrectCount,
    unattemptedCount,
    timeTaken,
    categoryBreakdown = {},
    solutions = [],
  } = result;

  const minutesSpent = Math.floor(timeTaken / 60);
  const secondsSpent = timeTaken % 60;
  const timeFormatted = `${minutesSpent}m ${secondsSpent}s`;
  const avgSecondsPerQ = totalQuestions > 0 ? Math.round(timeTaken / totalQuestions) : 0;

  // Filtered solutions
  const filteredSolutions = solutions.filter((sol) => {
    if (filterCategory !== 'all' && sol.category !== filterCategory) return false;
    if (filterStatus === 'correct' && !sol.isCorrect) return false;
    if (filterStatus === 'incorrect' && (sol.isCorrect || sol.selectedOption === null)) return false;
    if (filterStatus === 'unattempted' && sol.selectedOption !== null) return false;
    return true;
  });

  const getRecruiterVerdict = () => {
    if (accuracy >= 75) {
      return {
        verdict: 'Qualified for Technical Interview Call',
        tag: 'Round 1 Cleared',
        color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
        note: `Your score is comfortably above the expected ${company} cutoff threshold (typically ~65-70%). Keep practicing coding and technical fundamentals.`,
      };
    } else if (accuracy >= 55) {
      return {
        verdict: 'Borderline Cutoff (Practice Speed)',
        tag: 'Moderate Range',
        color: 'text-amber-400 bg-amber-500/10 border-amber-500/30',
        note: `You are close to the qualifying cutoff for ${company}. Focus on Quantitative Aptitude speed and verbal sentence correction to push above 75%.`,
      };
    } else {
      return {
        verdict: 'Below Typical Placement Cutoff',
        tag: 'Needs Systematic Practice',
        color: 'text-rose-400 bg-rose-500/10 border-rose-500/30',
        note: `Most placement drives filter candidates scoring below 60%. Review the formula cheatsheet and take 2-3 topic-specific sectional mocks.`,
      };
    }
  };

  const verdict = getRecruiterVerdict();

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-16 animate-fade-in">
      
      {/* Top Assessment Score Card */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-6 sm:p-8 shadow-lg space-y-6">
        
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-slate-800">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full border ${verdict.color}`}>
                {verdict.tag}
              </span>
              <span className="text-xs text-slate-400">
                Pattern: <strong className="text-slate-200">{company}</strong>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {title}
            </h1>

            <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
              {verdict.note}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to="/analytics"
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-sm transition"
              >
                <BarChart3 className="w-3.5 h-3.5" />
                <span>View Analytics Trendline</span>
              </Link>
              <Link
                to="/practice"
                className="flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs transition"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retake Similar Mock</span>
              </Link>
            </div>
          </div>

          {/* Right Accuracy Gauge */}
          <div className="flex flex-col items-center justify-center p-5 rounded-2xl bg-slate-950 border border-slate-800 min-w-[170px] text-center">
            <div className="text-4xl font-extrabold font-mono text-indigo-400">
              {accuracy}%
            </div>
            <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mt-1">Accuracy</div>
            <div className="text-xs text-slate-300 mt-1.5 font-mono">
              <strong className="text-emerald-400">{score}</strong> / {maxScore} Marks
            </div>
          </div>
        </div>

        {/* 4 Assessment Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center text-xs">
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="font-bold text-emerald-400 text-base">{correctCount}</div>
            <div className="text-slate-400 text-[11px] mt-0.5">Correct Answers</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="font-bold text-rose-400 text-base">{incorrectCount}</div>
            <div className="text-slate-400 text-[11px] mt-0.5">Incorrect</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="font-bold text-slate-400 text-base">{unattemptedCount}</div>
            <div className="text-slate-400 text-[11px] mt-0.5">Skipped / Left</div>
          </div>
          <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
            <div className="font-bold text-amber-400 text-base">{timeFormatted}</div>
            <div className="text-slate-400 text-[11px] mt-0.5">Avg: {avgSecondsPerQ}s / question</div>
          </div>
        </div>
      </div>

      {/* Category Sectional Breakdown */}
      <div className="rounded-2xl bg-slate-900 border border-slate-800 p-5 sm:p-6 shadow-sm space-y-4">
        <h2 className="text-sm font-bold text-white flex items-center gap-2">
          <Target className="w-4 h-4 text-indigo-400" />
          <span>Sectional Performance Analysis</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          {Object.entries(categoryBreakdown).map(([catKey, data]) => {
            const catNames = { quant: 'Quantitative Aptitude', logical: 'Logical Reasoning', verbal: 'Verbal Ability' };
            const catColors = { quant: 'bg-blue-500', logical: 'bg-purple-500', verbal: 'bg-emerald-500' };

            return (
              <div key={catKey} className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center text-xs font-semibold">
                  <span className="text-slate-200">{catNames[catKey] || catKey}</span>
                  <span className="text-white font-mono">{data.accuracy}%</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${catColors[catKey] || 'bg-indigo-500'}`}
                    style={{ width: `${data.accuracy}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-[11px] text-slate-400 pt-0.5">
                  <span>Solved: {data.correct} / {data.total}</span>
                  <span className={data.accuracy >= 70 ? 'text-emerald-400' : 'text-amber-400'}>
                    {data.accuracy >= 70 ? 'Good Pace' : 'Needs Focus'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Question-By-Question Detailed Solutions */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-1 border-b border-slate-800">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span>Step-by-Step Question Solutions</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Review formulas, calculations, and shortcut techniques.
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={expandAll}
              className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white text-xs"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="px-2.5 py-1 rounded bg-slate-800 text-slate-300 hover:text-white text-xs"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 text-xs">
          <span className="text-slate-400 mr-1 font-medium text-[11px]">Filter:</span>
          {['all', 'correct', 'incorrect', 'unattempted'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-2.5 py-0.5 rounded-lg font-semibold capitalize transition text-xs ${
                filterStatus === status
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-white'
              }`}
            >
              {status}
            </button>
          ))}
        </div>

        {/* Question Solutions List */}
        <div className="space-y-2.5 pt-1">
          {filteredSolutions.map((sol, idx) => {
            const isExpanded = !!expandedSolutions[idx];
            const isAns = sol.selectedOption !== null && sol.selectedOption !== undefined && sol.selectedOption !== -1;
            const optionLetters = ['A', 'B', 'C', 'D', 'E'];

            return (
              <div
                key={sol._id || idx}
                className="rounded-xl bg-slate-900 border border-slate-800 overflow-hidden transition"
              >
                {/* Header Line */}
                <div
                  onClick={() => toggleExpand(idx)}
                  className="p-3.5 sm:p-4 flex items-start justify-between gap-3 cursor-pointer hover:bg-slate-850 transition"
                >
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="mt-0.5 flex-shrink-0">
                      {sol.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : isAns ? (
                        <XCircle className="w-4 h-4 text-rose-400" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-slate-500" />
                      )}
                    </div>

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-mono font-bold text-slate-400">
                          Q {idx + 1}
                        </span>
                        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-slate-950 text-slate-300 capitalize border border-slate-800">
                          {sol.category}
                        </span>
                        <span
                          className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                            sol.isCorrect
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : isAns
                              ? 'bg-rose-500/20 text-rose-300'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {sol.isCorrect ? 'Correct' : isAns ? 'Incorrect' : 'Skipped'}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm font-medium text-slate-200 line-clamp-1">
                        {sol.text}
                      </p>
                    </div>
                  </div>

                  <button className="text-slate-400 hover:text-white p-1">
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </button>
                </div>

                {/* Expanded Solution */}
                {isExpanded && (
                  <div className="px-4 pb-4 pt-2 border-t border-slate-800 bg-slate-950/60 space-y-3 text-xs animate-fade-in">
                    
                    <p className="text-slate-100 font-medium whitespace-pre-line leading-relaxed">
                      {sol.text}
                    </p>

                    <div className="space-y-1.5">
                      {sol.options?.map((opt, optIdx) => {
                        const isCorrectOpt = optIdx === sol.correctAnswer;
                        const isUserChoice = optIdx === sol.selectedOption;

                        let optStyle = 'bg-slate-900 border-slate-800 text-slate-300';
                        if (isCorrectOpt) {
                          optStyle = 'bg-emerald-950/50 border-emerald-500/80 text-emerald-200 font-semibold';
                        } else if (isUserChoice && !sol.isCorrect) {
                          optStyle = 'bg-rose-950/50 border-rose-500/80 text-rose-200';
                        }

                        return (
                          <div
                            key={optIdx}
                            className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${optStyle}`}
                          >
                            <div className="flex items-center space-x-2">
                              <span className="font-mono font-bold w-4">{optionLetters[optIdx]}.</span>
                              <span>{opt}</span>
                            </div>
                            <div className="flex items-center space-x-1 text-[10px] font-bold uppercase">
                              {isCorrectOpt && <span className="text-emerald-400">✓ Correct Option</span>}
                              {isUserChoice && !isCorrectOpt && <span className="text-rose-400">✗ Your Choice</span>}
                              {isUserChoice && isCorrectOpt && <span className="text-emerald-400">(Your Choice)</span>}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="p-3.5 rounded-xl bg-indigo-950/30 border border-indigo-800/40 space-y-1">
                      <div className="font-bold text-indigo-300 text-xs flex items-center gap-1.5">
                        <Zap className="w-3.5 h-3.5 text-indigo-400" />
                        <span>Step-by-Step Mathematical Explanation:</span>
                      </div>
                      <p className="text-slate-200 leading-relaxed whitespace-pre-line font-mono text-[11px]">
                        {sol.explanation}
                      </p>
                    </div>

                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
