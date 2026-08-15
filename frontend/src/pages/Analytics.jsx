import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { analyticsAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  BarChart,
  Bar,
} from 'recharts';
import {
  BarChart3,
  Award,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Compass,
  ArrowUpRight,
  Sparkles,
  BookOpen,
  Building2,
  Calendar,
  Layers
} from 'lucide-react';

export const Analytics = () => {
  const { isAuthenticated, loginAsDemo } = useAuth();
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnalytics = async () => {
      setLoading(true);
      try {
        if (!isAuthenticated) {
          await loginAsDemo();
        }
        const res = await analyticsAPI.getDashboard();
        if (res.data.success) {
          setDashboardData(res.data.data);
        }
      } catch (err) {
        console.error('Analytics load error:', err);
        setError('Unable to load analytics.');
      } finally {
        setLoading(false);
      }
    };

    fetchAnalytics();
  }, [isAuthenticated]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="text-sm font-semibold text-slate-300">Loading Performance Analytics & Trends...</div>
      </div>
    );
  }

  const {
    totalTests = 0,
    averageAccuracy = 0,
    totalQuestionsSolved = 0,
    totalCorrect = 0,
    totalIncorrect = 0,
    totalTimeSpentMinutes = 0,
    bestCategory = 'None',
    weakestCategory = 'None',
    accuracyTrend = [],
    categoryStats = {},
    companyStats = [],
    recentAttempts = [],
  } = dashboardData || {};

  // Custom Recharts Tooltip
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 border border-slate-700 p-3 rounded-xl shadow-xl text-xs space-y-1">
          <p className="font-bold text-white">{data.title || `Test #${data.testIndex}`}</p>
          <p className="text-slate-400">Date: <span className="text-slate-200">{data.date}</span></p>
          <p className="text-indigo-400 font-semibold font-mono">
            Accuracy: {data.accuracy}% ({data.score}/{data.maxScore} marks)
          </p>
          <p className="text-slate-400">Time: {data.timeTakenMinutes} mins</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 pb-16 animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 text-xs font-semibold mb-2">
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Placement Intelligence & Diagnostics</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">
            Performance & Accuracy Analytics
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Real-time tracking of test attempts, sectional mastery, and hiring readiness trends.
          </p>
        </div>

        <Link
          to="/practice"
          className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-bold shadow-lg shadow-indigo-600/20 transition transform hover:-translate-y-0.5 active:scale-95 self-start sm:self-auto"
        >
          <Compass className="w-4 h-4" />
          <span>Launch New Mock</span>
        </Link>
      </div>

      {/* Top 4 Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
            <span>Total Mocks Taken</span>
            <Award className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-white pt-1">
            {totalTests}
          </div>
          <div className="text-[11px] text-slate-500">
            {totalQuestionsSolved} Questions Evaluated
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
            <span>Overall Accuracy</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-emerald-400 pt-1">
            {averageAccuracy}%
          </div>
          <div className="text-[11px] text-slate-500">
            {totalCorrect} Correct / {totalIncorrect} Incorrect
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
            <span>Strongest Section</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-xl font-bold text-amber-300 pt-2 truncate">
            {bestCategory}
          </div>
          <div className="text-[11px] text-slate-500">
            Highest historical accuracy
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 shadow-lg space-y-1">
          <div className="flex justify-between items-center text-slate-400 text-xs font-medium">
            <span>Practice Time Spent</span>
            <Clock className="w-4 h-4 text-purple-400" />
          </div>
          <div className="text-3xl font-extrabold font-mono text-purple-400 pt-1">
            {totalTimeSpentMinutes} <span className="text-sm font-sans font-medium text-slate-400">Mins</span>
          </div>
          <div className="text-[11px] text-slate-500">
            Total proctored duration
          </div>
        </div>

      </div>

      {/* Accuracy Trend Over Time Chart (Recharts) */}
      <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-800">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-indigo-400" />
              <span>Accuracy Trend Over Time</span>
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Visual progression of candidate accuracy % across successive test attempts.
            </p>
          </div>
          <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded bg-indigo-950 text-indigo-300 border border-indigo-800 self-start">
            Interactive Recharts
          </span>
        </div>

        {accuracyTrend.length > 0 ? (
          <div className="w-full h-72 sm:h-80 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={accuracyTrend} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="accuracyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.5} />
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" stroke="#64748b" textAnchor="middle" tick={{ fontSize: 11 }} />
                <YAxis domain={[0, 100]} stroke="#64748b" tick={{ fontSize: 11 }} unit="%" />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="accuracy"
                  stroke="#818cf8"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#accuracyGradient)"
                  activeDot={{ r: 6, fill: '#6366f1', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="py-12 text-center text-xs text-slate-500">
            No mock tests recorded yet. Complete your first test to view the accuracy trend.
          </div>
        )}
      </div>

      {/* Two Column Grid: Sectional Mastery + Company Readiness */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Sectional Mastery Breakdown */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Layers className="w-4 h-4 text-purple-400" />
              <span>Sectional Mastery Breakdown</span>
            </h3>
            <span className="text-xs text-slate-400">Target: &gt;75%</span>
          </div>

          <div className="space-y-4">
            {Object.entries(categoryStats).map(([key, data]) => {
              const titles = { quant: 'Quantitative Aptitude', logical: 'Logical Reasoning', verbal: 'Verbal Ability' };
              const colors = { quant: 'bg-blue-500', logical: 'bg-purple-500', verbal: 'bg-emerald-500' };

              const getLevelBadge = (level) => {
                switch (level) {
                  case 'Mastered':
                    return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
                  case 'Proficient':
                    return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30';
                  case 'Developing':
                    return 'bg-amber-500/20 text-amber-300 border-amber-500/30';
                  default:
                    return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
                }
              };

              return (
                <div key={key} className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">{titles[key] || key}</span>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${getLevelBadge(data.level)}`}>
                      {data.level}
                    </span>
                  </div>

                  <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${colors[key] || 'bg-indigo-500'}`}
                      style={{ width: `${data.accuracy}%` }}
                    ></div>
                  </div>

                  <div className="flex justify-between text-[11px] text-slate-400 pt-0.5">
                    <span>{data.correct} / {data.total} Solved Correctly</span>
                    <span className="font-mono font-bold text-slate-200">{data.accuracy}% Accuracy</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Company Readiness Breakdown */}
        <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800">
            <h3 className="font-bold text-white text-base flex items-center gap-2">
              <Building2 className="w-4 h-4 text-indigo-400" />
              <span>Target Company Readiness</span>
            </h3>
            <span className="text-xs text-slate-400">Recruiter Benchmarks</span>
          </div>

          <div className="space-y-3">
            {companyStats.length > 0 ? (
              companyStats.map((cs) => (
                <div key={cs.company} className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800 flex items-center justify-between">
                  <div className="space-y-0.5">
                    <div className="font-bold text-xs text-white">{cs.company} Recruitment Track</div>
                    <div className="text-[11px] text-slate-400">
                      {cs.testsTaken} Tests Taken | Average Score: {Math.round(cs.totalScore / cs.testsTaken)} marks
                    </div>
                  </div>

                  <div className="text-right space-y-1">
                    <div className="font-mono font-bold text-sm text-indigo-400">{cs.averageAccuracy}%</div>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                        cs.readiness === 'Placement Ready'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-300'
                      }`}
                    >
                      {cs.readiness}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-xs text-slate-500">
                Attempt company mocks (TCS, Infosys, Wipro, Accenture) to generate company readiness ratings.
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Past Attempt History Log */}
      <div className="rounded-3xl bg-slate-900/80 border border-slate-800 p-6 sm:p-8 shadow-xl space-y-4">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800">
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-400" />
            <span>Test Attempt History</span>
          </h3>
          <span className="text-xs text-slate-400 font-medium">Last {recentAttempts.length} Attempts</span>
        </div>

        {recentAttempts.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-3 px-3">Date</th>
                  <th className="py-3 px-3">Test Title</th>
                  <th className="py-3 px-3">Company</th>
                  <th className="py-3 px-3">Score</th>
                  <th className="py-3 px-3">Accuracy</th>
                  <th className="py-3 px-3">Duration</th>
                  <th className="py-3 px-3 text-right">Solutions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60">
                {recentAttempts.map((att) => {
                  const d = new Date(att.completedAt);
                  const dateStr = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

                  return (
                    <tr key={att._id} className="hover:bg-slate-800/40 transition">
                      <td className="py-3.5 px-3 font-mono text-slate-400">{dateStr}</td>
                      <td className="py-3.5 px-3 font-semibold text-white">{att.title}</td>
                      <td className="py-3.5 px-3">
                        <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 text-[10px]">
                          {att.company}
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-mono font-bold text-emerald-400">
                        {att.score} / {att.maxScore}
                      </td>
                      <td className="py-3.5 px-3">
                        <span
                          className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] ${
                            att.accuracy >= 75
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : att.accuracy >= 50
                              ? 'bg-indigo-500/20 text-indigo-300'
                              : 'bg-amber-500/20 text-amber-300'
                          }`}
                        >
                          {att.accuracy}%
                        </span>
                      </td>
                      <td className="py-3.5 px-3 font-mono text-slate-400">
                        {Math.floor(att.timeTaken / 60)}m {att.timeTaken % 60}s
                      </td>
                      <td className="py-3.5 px-3 text-right">
                        <Link
                          to={`/results/${att._id}`}
                          className="inline-flex items-center space-x-1 text-indigo-400 hover:text-indigo-300 font-semibold transition"
                        >
                          <span>Review</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="py-8 text-center text-xs text-slate-500">
            No past test attempts found.
          </div>
        )}
      </div>

    </div>
  );
};
