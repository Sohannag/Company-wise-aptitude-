import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  Award, 
  BarChart3, 
  BookOpen, 
  Compass, 
  LogOut, 
  Menu, 
  User, 
  X,
  Zap,
  Flame,
  FileText,
  BookmarkCheck
} from 'lucide-react';

export const Navbar = ({ onOpenCheatsheet }) => {
  const { user, isAuthenticated, logout, loginAsDemo } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [demoLoading, setDemoLoading] = useState(false);

  const isTestScreen = location.pathname.startsWith('/test/');

  const handleDemoClick = async () => {
    setDemoLoading(true);
    const res = await loginAsDemo();
    setDemoLoading(false);
    if (res.success) {
      navigate('/analytics');
    }
  };

  const navLinks = [
    { name: 'Mock Tests', path: '/', icon: Award },
    { name: 'Custom Practice', path: '/practice', icon: Compass },
    { name: 'Analytics & Trends', path: '/analytics', icon: BarChart3 },
    { name: 'Question Bank', path: '/questions', icon: BookOpen },
  ];

  if (isTestScreen) {
    return (
      <header className="border-b border-slate-800 bg-slate-950/95 backdrop-blur sticky top-0 z-40 px-4 py-2.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-7 h-7 rounded-lg bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
                PA
              </div>
              <span className="font-bold text-sm text-slate-100">Placement<span className="text-indigo-400">Ace</span></span>
            </Link>
            <span className="h-4 w-px bg-slate-800"></span>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-900 text-slate-300 border border-slate-800">
              Proctored Test Environment
            </span>
          </div>
          <div className="flex items-center space-x-3 text-xs text-slate-400">
            <span className="hidden sm:inline-flex items-center gap-1.5 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              Auto-Save Active
            </span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <nav className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800/90">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-15 py-2.5">
          
          {/* Brand Logo */}
          <Link to="/" className="flex items-center space-x-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-indigo-600 to-indigo-500 flex items-center justify-center text-white font-black text-sm shadow-md shadow-indigo-600/20 group-hover:scale-102 transition">
              PA
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1">
                Placement<span className="text-indigo-400">Ace</span>
              </span>
              <span className="text-[10px] block text-slate-400 tracking-wider font-semibold uppercase -mt-1">
                Campus Aptitude Arena
              </span>
            </div>
          </Link>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`flex items-center space-x-2 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    isActive
                      ? 'bg-slate-900 text-indigo-400 border border-slate-800 shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-900/60'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Side Tools & Auth */}
          <div className="hidden md:flex items-center space-x-3">
            
            {/* Quick Prep Cheatsheet Button */}
            {onOpenCheatsheet && (
              <button
                onClick={onOpenCheatsheet}
                className="flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-500/10 border border-amber-500/30 hover:bg-amber-500/20 transition"
                title="Aptitude Formula Shortcuts"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Formula Sheet</span>
              </button>
            )}

            {/* Daily Prep Streak */}
            <div className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-semibold text-orange-400" title="Your Prep Streak">
              <Flame className="w-3.5 h-3.5 fill-current" />
              <span>3 Day Streak</span>
            </div>

            {isAuthenticated ? (
              <div className="flex items-center space-x-2">
                <Link
                  to="/analytics"
                  className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 text-xs text-slate-200 transition"
                >
                  <div className="w-5 h-5 rounded-full bg-indigo-600 flex items-center justify-center text-white text-[10px] font-bold">
                    {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="font-semibold">{user?.name || 'Candidate'}</span>
                </Link>
                <button
                  onClick={logout}
                  title="Logout"
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                >
                  <LogOut className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <button
                  onClick={handleDemoClick}
                  disabled={demoLoading}
                  className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-indigo-300 bg-indigo-950/70 border border-indigo-800 hover:bg-indigo-900 transition"
                >
                  <span>{demoLoading ? 'Loading...' : 'Demo Login'}</span>
                </button>
                <Link
                  to="/login"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-slate-900 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-500 transition shadow-sm"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center space-x-2">
            {onOpenCheatsheet && (
              <button
                onClick={onOpenCheatsheet}
                className="p-1.5 rounded-lg text-amber-300 bg-amber-500/10 border border-amber-500/30 text-xs"
              >
                <FileText className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-900"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-slate-800 bg-slate-950 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-3 py-2 rounded-lg text-xs font-medium ${
                  isActive
                    ? 'bg-slate-900 text-indigo-400 border border-slate-800'
                    : 'text-slate-300 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{link.name}</span>
              </Link>
            );
          })}

          <div className="pt-3 border-t border-slate-800 flex flex-col space-y-2">
            {isAuthenticated ? (
              <div className="flex items-center justify-between px-2 py-1.5">
                <span className="text-xs text-slate-300">Logged in as <strong className="text-white">{user?.name}</strong></span>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="text-xs text-rose-400 hover:underline flex items-center gap-1"
                >
                  <LogOut className="w-3 h-3" /> Logout
                </button>
              </div>
            ) : (
              <>
                <button
                  onClick={() => { handleDemoClick(); setMobileMenuOpen(false); }}
                  className="w-full py-2 rounded-lg text-xs font-semibold text-indigo-300 bg-indigo-950 border border-indigo-800"
                >
                  ⚡ Instant Demo Login
                </button>
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 rounded-lg text-xs font-semibold text-slate-300 bg-slate-900"
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-center py-2 rounded-lg text-xs font-semibold text-white bg-indigo-600"
                  >
                    Sign Up
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
