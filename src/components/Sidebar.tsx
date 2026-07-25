import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  BarChart3,
  FileText,
  Briefcase,
  Sparkles,
  Home,
  ChevronLeft,
  ChevronRight,
  UserCheck,
  CheckCircle2,
  Zap,
  TrendingUp,
} from 'lucide-react';
import { useAnalysis } from '../context/AnalysisContext';

export const Sidebar: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const { analysisData } = useAnalysis();
  const location = useLocation();

  const navItems = [
    { name: 'Overview', path: '/', icon: Home },
    { name: 'Dashboard', path: '/dashboard', icon: BarChart3 },
    { name: 'Resume Upload', path: '/upload-resume', icon: FileText },
    { name: 'Job Description', path: '/upload-jd', icon: Briefcase },
    { name: 'Matching Report', path: '/report', icon: Sparkles },
  ];

  return (
    <aside
      className={`hidden lg:flex flex-col border-r border-slate-200/80 dark:border-slate-800/80 bg-white/70 dark:bg-slate-900/70 backdrop-blur-xl transition-all duration-300 relative z-20 shrink-0 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Collapse Toggle Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-6 w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center shadow-md hover:bg-indigo-700 transition-colors z-30"
        title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <ChevronRight className="w-3.5 h-3.5" /> : <ChevronLeft className="w-3.5 h-3.5" />}
      </button>

      {/* Profile / Candidate Banner */}
      <div className={`p-4 border-b border-slate-200/80 dark:border-slate-800/80 ${collapsed ? 'text-center' : ''}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shrink-0 shadow-sm">
            <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-white font-bold text-sm">
              {analysisData.candidateName.charAt(0)}
            </div>
          </div>
          {!collapsed && (
            <div className="overflow-hidden">
              <h4 className="font-semibold text-xs text-slate-900 dark:text-slate-100 truncate">
                {analysisData.candidateName}
              </h4>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                {analysisData.candidateTitle}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 py-4 px-3 space-y-1">
        <div className={`px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 ${collapsed ? 'hidden' : 'block'}`}>
          Main Menu
        </div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md shadow-indigo-500/20'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/60'
              }`}
              title={collapsed ? item.name : undefined}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-500 dark:text-slate-400'}`} />
              {!collapsed && <span>{item.name}</span>}
            </NavLink>
          );
        })}
      </div>

      {/* Quick Metrics Widget */}
      {!collapsed && (
        <div className="p-3 m-3 rounded-2xl bg-gradient-to-br from-indigo-900/90 via-slate-900 to-purple-900/90 border border-indigo-500/30 text-white shadow-xl space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-indigo-300 flex items-center gap-1">
              <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400" /> Match Score
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              {analysisData.jobMatchScore}%
            </span>
          </div>

          <div className="w-full bg-slate-800/80 rounded-full h-2 overflow-hidden border border-slate-700/50">
            <div
              className="bg-gradient-to-r from-blue-500 via-indigo-400 to-emerald-400 h-full rounded-full transition-all duration-700"
              style={{ width: `${analysisData.jobMatchScore}%` }}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px] pt-1 border-t border-indigo-500/20">
            <div>
              <span className="text-slate-400 block">Resume Score</span>
              <span className="font-bold text-indigo-200">{analysisData.resumeScore}/100</span>
            </div>
            <div>
              <span className="text-slate-400 block">ATS Friendly</span>
              <span className="font-bold text-emerald-300">{analysisData.atsScore}%</span>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};
