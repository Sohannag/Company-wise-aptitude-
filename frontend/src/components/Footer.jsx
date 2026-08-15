import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Shield, Sparkles, BookOpen, Target } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-slate-800/80 bg-slate-950/80 pt-12 pb-8 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-slate-800/60">
          
          {/* Brand Info */}
          <div className="md:col-span-1 space-y-3">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold shadow-md shadow-indigo-600/30">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-extrabold text-lg text-white">Placement<span className="text-indigo-400">Ace</span></span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              Full-Stack placement aptitude preparation platform engineered for cracking high-frequency campus hiring rounds.
            </p>
          </div>

          {/* Company Tracks */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Company Mocks</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/test/start?company=TCS" className="hover:text-indigo-300 transition">TCS NQT National Mock</Link></li>
              <li><Link to="/test/start?company=Infosys" className="hover:text-indigo-300 transition">Infosys Aptitude & Reasoning</Link></li>
              <li><Link to="/test/start?company=Wipro" className="hover:text-indigo-300 transition">Wipro Elite NLTH Test</Link></li>
              <li><Link to="/test/start?company=Accenture" className="hover:text-indigo-300 transition">Accenture Cognitive Mock</Link></li>
              <li><Link to="/test/start?company=Cognizant" className="hover:text-indigo-300 transition">Cognizant GenC Elevate</Link></li>
            </ul>
          </div>

          {/* Aptitude Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Topic Mastery</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li><Link to="/test/start?category=quant" className="hover:text-indigo-300 transition">Quantitative Aptitude</Link></li>
              <li><Link to="/test/start?category=logical" className="hover:text-indigo-300 transition">Logical Reasoning</Link></li>
              <li><Link to="/test/start?category=verbal" className="hover:text-indigo-300 transition">Verbal Ability & English</Link></li>
              <li><Link to="/practice" className="hover:text-indigo-300 transition">Custom Practice Arena</Link></li>
            </ul>
          </div>

          {/* Quick Stats & Features */}
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-200 mb-3">Platform Features</h4>
            <div className="flex items-center space-x-2 text-xs text-slate-300">
              <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
              <span>Real-Time Countdown Timer</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-300">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>Instant Auto-Graded Scores</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-300">
              <Target className="w-3.5 h-3.5 text-purple-400" />
              <span>Recharts Performance Analytics</span>
            </div>
          </div>

        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} PlacementAce. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Engineered for Campus Recruitment Readiness
          </p>
        </div>
      </div>
    </footer>
  );
};
