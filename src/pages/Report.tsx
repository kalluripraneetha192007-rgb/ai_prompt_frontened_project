import React from 'react';
import { motion } from 'framer-motion';
import { useAnalysis } from '../context/AnalysisContext';
import { ScoreCard } from '../components/ScoreCard';
import { SkillChart } from '../components/SkillChart';
import { RecommendationCard } from '../components/RecommendationCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import {
  Sparkles,
  Download,
  Share2,
  Printer,
  CheckCircle2,
  XCircle,
  Briefcase,
  Award,
  FileText,
  Target,
  ArrowRight,
  Zap,
  Building2,
  MapPin,
  DollarSign,
  FileCheck,
  TrendingUp,
} from 'lucide-react';
import toast from 'react-hot-toast';

export const Report: React.FC = () => {
  const { analysisData, isAnalyzing, triggerDownloadReport, exportJsonData } = useAnalysis();

  if (isAnalyzing) {
    return <LoadingSpinner message="Generating Candidate Evaluation Report & Skill Matrix..." />;
  }

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Report link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-8 pb-12 print:space-y-4">
      {/* Top Banner & Print/Export Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold border border-purple-500/20">
              Candidate Evaluation Report
            </span>
            <span className="text-xs text-slate-400">Report ID: <strong>{analysisData.id}</strong></span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            {analysisData.candidateName} — {analysisData.jobTitle}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Target Company: <span className="font-bold">{analysisData.companyName}</span> • Generated on {new Date().toLocaleDateString()}
          </p>
        </div>

        {/* Toolbar Buttons */}
        <div className="flex items-center gap-2 flex-wrap print:hidden">
          <button
            onClick={handleShare}
            className="p-2.5 rounded-xl glass-card text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-300 dark:border-slate-700"
            title="Share Link"
          >
            <Share2 className="w-4 h-4" />
          </button>
          <button
            onClick={handlePrint}
            className="p-2.5 rounded-xl glass-card text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-300 dark:border-slate-700"
            title="Print Report"
          >
            <Printer className="w-4 h-4" />
          </button>
          <button
            onClick={exportJsonData}
            className="px-3.5 py-2.5 rounded-xl glass-card text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-300 dark:border-slate-700"
          >
            Export JSON
          </button>
          <button
            onClick={triggerDownloadReport}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-xs font-bold shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/35 transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* Candidate Score Hero Section */}
      <div className="glass-card-glow rounded-3xl p-6 md:p-8 border shadow-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 border-b border-indigo-500/20 pb-6">
          <div className="space-y-2 max-w-xl">
            <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-semibold border border-emerald-500/30">
              Overall Recommendation: Strong Hire Match
            </span>
            <h2 className="text-2xl font-bold text-white">AI Candidate Assessment</h2>
            <p className="text-xs text-slate-300 leading-relaxed">
              {analysisData.summary}
            </p>
          </div>

          {/* Hero Score Badge */}
          <div className="flex items-center gap-4 bg-slate-900/80 p-4 rounded-2xl border border-indigo-500/30">
            <div className="text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">Job Match Score</span>
              <span className="text-4xl font-black text-emerald-400">{analysisData.jobMatchScore}%</span>
            </div>
            <div className="w-px h-10 bg-slate-700" />
            <div className="text-center">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider block">ATS Pass Rate</span>
              <span className="text-2xl font-bold text-indigo-300">{analysisData.atsScore}%</span>
            </div>
          </div>
        </div>

        {/* Quick Highlights Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <span className="text-slate-400 block">Candidate:</span>
            <span className="font-bold text-white">{analysisData.candidateName}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Target Role:</span>
            <span className="font-bold text-white">{analysisData.jobTitle}</span>
          </div>
          <div>
            <span className="text-slate-400 block">Experience:</span>
            <span className="font-bold text-white">{analysisData.yearsOfExperience} Years</span>
          </div>
          <div>
            <span className="text-slate-400 block">Skills Matched:</span>
            <span className="font-bold text-emerald-400">{analysisData.skillsFound.length} Detected</span>
          </div>
        </div>
      </div>

      {/* Main Charts & Analytics Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Skill Chart */}
        <div className="lg:col-span-7 space-y-6">
          <SkillChart
            skillsFound={analysisData.skillsFound}
            missingSkills={analysisData.missingSkills}
            categoryScores={analysisData.categoryScores}
          />

          {/* Matched Skill Details */}
          <div className="glass-card rounded-2xl p-5 border shadow-sm space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Verified Competency Matrix
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {analysisData.skillsFound.map((s) => (
                <div
                  key={s.name}
                  className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs flex items-center justify-between"
                >
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{s.name}</span>
                  <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                    {s.proficiencyScore}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Missing Skills & Action Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          {/* Skill Gap Analysis */}
          <div className="glass-card rounded-2xl p-5 border shadow-sm space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <XCircle className="w-4 h-4 text-rose-500" />
              Critical Skill Gaps Identified
            </h3>
            <div className="space-y-2">
              {analysisData.missingSkills.map((sk) => (
                <div
                  key={sk.name}
                  className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-950 dark:text-rose-200 text-xs flex items-center justify-between"
                >
                  <div>
                    <p className="font-bold text-slate-900 dark:text-white">{sk.name}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400">{sk.category} Category</p>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-600 dark:text-rose-300 text-[10px] font-bold">
                    {sk.importance} Priority
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Resume Enhancements */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              Tailored Resume Enhancements
            </h3>
            <div className="space-y-3">
              {analysisData.recommendations.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Jobs */}
      <div className="glass-card rounded-2xl p-6 border shadow-lg space-y-4">
        <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
          <Briefcase className="w-5 h-5 text-indigo-500" />
          AI Job Recommendations & Matching Salaries
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analysisData.jobRecommendations.map((job) => (
            <div
              key={job.id}
              className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-xs text-indigo-600 dark:text-indigo-400">{job.company}</span>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold">
                    {job.matchScore}% Match
                  </span>
                </div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">{job.title}</h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">{job.location} • {job.type}</p>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1">{job.salaryRange}</p>
              </div>

              <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                <button
                  onClick={() => toast.success(`Application redirect initiated for ${job.title} at ${job.company}!`)}
                  className="w-full py-2 rounded-xl bg-indigo-600 text-white font-semibold text-xs hover:bg-indigo-700 transition-colors"
                >
                  Apply Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
