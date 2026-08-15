import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, ArrowRight, BookCheck, Briefcase } from 'lucide-react';

export const TestCard = ({
  title,
  subtitle,
  category = 'mixed',
  company = 'General',
  questionCount = 10,
  durationMinutes = 10,
  difficulty = 'medium',
  packageInfo = '3.5 - 9 LPA',
  tags = [],
}) => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate(`/test/start?company=${encodeURIComponent(company)}&category=${encodeURIComponent(category)}&count=${questionCount}&duration=${durationMinutes}`);
  };

  const getCompanyTheme = () => {
    switch (company.toUpperCase()) {
      case 'TCS':
        return { tagBg: 'bg-blue-500/10 text-blue-400 border-blue-500/30', border: 'hover:border-blue-500/50' };
      case 'INFOSYS':
        return { tagBg: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30', border: 'hover:border-indigo-500/50' };
      case 'WIPRO':
        return { tagBg: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30', border: 'hover:border-emerald-500/50' };
      case 'ACCENTURE':
        return { tagBg: 'bg-purple-500/10 text-purple-400 border-purple-500/30', border: 'hover:border-purple-500/50' };
      case 'COGNIZANT':
        return { tagBg: 'bg-amber-500/10 text-amber-400 border-amber-500/30', border: 'hover:border-amber-500/50' };
      default:
        return { tagBg: 'bg-slate-800 text-slate-300 border-slate-700', border: 'hover:border-slate-600' };
    }
  };

  const theme = getCompanyTheme();

  return (
    <div className={`rounded-2xl bg-slate-900/85 border border-slate-800 p-5 ${theme.border} hover:bg-slate-900 transition-all duration-200 shadow-md flex flex-col justify-between`}>
      <div>
        {/* Top Badges */}
        <div className="flex items-center justify-between gap-2 mb-3">
          <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${theme.tagBg}`}>
            {company} Drive Pattern
          </span>
          <span className="text-[11px] font-medium px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
            {difficulty.toUpperCase()}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white mb-1.5 line-clamp-1">
          {title}
        </h3>

        <p className="text-xs text-slate-400 mb-3.5 line-clamp-2 leading-relaxed">
          {subtitle || `Comprehensive placement aptitude test covering Quantitative, Logical, and Verbal rounds.`}
        </p>

        {/* CTC / Package indicator */}
        {packageInfo && (
          <div className="flex items-center space-x-1.5 text-[11px] text-slate-300 font-medium mb-3">
            <Briefcase className="w-3.5 h-3.5 text-indigo-400" />
            <span>Target CTC: <strong className="text-white">{packageInfo}</strong></span>
          </div>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((tag, idx) => (
            <span key={idx} className="text-[10px] font-medium px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800/80">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Footer Info & Action */}
      <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
        <div className="flex items-center space-x-3 text-xs text-slate-400 font-medium">
          <div className="flex items-center space-x-1">
            <BookCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span>{questionCount} Qs</span>
          </div>
          <div className="flex items-center space-x-1">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>{durationMinutes} Mins</span>
          </div>
        </div>

        <button
          onClick={handleStart}
          className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-sm transition active:scale-95"
        >
          <span>Start Test</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
