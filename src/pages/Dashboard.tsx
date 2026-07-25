import React from 'react';
import { motion } from 'framer-motion';
import { useAnalysis } from '../context/AnalysisContext';
import { ScoreCard } from '../components/ScoreCard';
import { SkillChart } from '../components/SkillChart';
import { RecommendationCard } from '../components/RecommendationCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { Link } from 'react-router-dom';
import {
  FileText,
  Target,
  Briefcase,
  GraduationCap,
  FolderGit2,
  CheckCircle2,
  XCircle,
  Download,
  Sparkles,
  ArrowRight,
  TrendingUp,
  Award,
  Zap,
  Building2,
  MapPin,
  DollarSign,
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { analysisData, isAnalyzing, triggerDownloadReport, exportJsonData } = useAnalysis();

  if (isAnalyzing) {
    return <LoadingSpinner message="Calculating AI Match Vectors, ATS Compatibility, and Skill Gaps..." />;
  }

  return (
    <div className="space-y-8 pb-12">
      {/* Top Banner & Quick Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200/80 dark:border-slate-800/80 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-md bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-bold border border-indigo-500/20">
              AI Dashboard
            </span>
            <span className="text-xs text-slate-400">Target Role: <strong className="text-slate-800 dark:text-slate-200">{analysisData.jobTitle}</strong></span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-1">
            Candidate Analytics Overview
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Resume document: <span className="font-semibold">{analysisData.resumeFileName}</span> ({analysisData.resumeUploadDate})
          </p>
        </div>

        {/* Header Action Buttons */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={exportJsonData}
            className="px-3.5 py-2 rounded-xl glass-card text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors border border-slate-300 dark:border-slate-700"
          >
            Export JSON
          </button>
          <button
            onClick={triggerDownloadReport}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white text-xs font-bold shadow-md shadow-indigo-500/20 hover:shadow-indigo-500/35 transition-all flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            Download PDF Report
          </button>
        </div>
      </div>

      {/* Primary Score Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <ScoreCard
          title="Job Match Score"
          score={analysisData.jobMatchScore}
          icon={Target}
          subtitle="Target Role Similarity"
          badgeText={analysisData.jobMatchScore >= 85 ? 'Strong Match' : 'Moderate'}
          colorScheme="blue"
        />
        <ScoreCard
          title="Resume Quality Score"
          score={analysisData.resumeScore}
          icon={FileText}
          subtitle="Structure & Clarity"
          badgeText="Verified"
          colorScheme="purple"
        />
        <ScoreCard
          title="ATS Compatibility"
          score={analysisData.atsScore}
          icon={Award}
          subtitle="Parser Compliance"
          badgeText="High Pass"
          colorScheme="emerald"
        />
      </div>

      {/* Candidate Background Summary Cards (Experience, Education, Projects) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Experience Level</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              {analysisData.yearsOfExperience} Years Professional
            </span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Education</span>
            <span className="text-sm font-bold text-slate-900 dark:text-white leading-tight block">
              {analysisData.educationLevel}
            </span>
          </div>
        </div>

        <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-sm flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <FolderGit2 className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-slate-500 dark:text-slate-400 block font-medium">Project Highlights</span>
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              {analysisData.projectCount}+ Technical Projects
            </span>
          </div>
        </div>
      </div>

      {/* Main Charts & Skill Gap Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Skill Chart & Skills Found */}
        <div className="lg:col-span-7 space-y-6">
          <SkillChart
            skillsFound={analysisData.skillsFound}
            missingSkills={analysisData.missingSkills}
            categoryScores={analysisData.categoryScores}
          />

          {/* Matched Skills Found Card */}
          <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              Verified Candidate Skills ({analysisData.skillsFound.length})
            </h3>
            <div className="flex flex-wrap gap-2 pt-1">
              {analysisData.skillsFound.map((skill) => (
                <span
                  key={skill.name}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold border border-slate-200 dark:border-slate-700"
                >
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  {skill.name}
                  <span className="text-[10px] text-slate-400 font-normal">({skill.proficiencyScore}%)</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Missing Skills & Recommendations */}
        <div className="lg:col-span-5 space-y-6">
          {/* Missing Skills Card */}
          <div className="glass-card rounded-2xl p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
                <XCircle className="w-4 h-4 text-rose-500" />
                Skill Gap & Missing Keywords ({analysisData.missingSkills.length})
              </h3>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Skills requested in job description not found in resume
            </p>
            <div className="space-y-2 pt-1">
              {analysisData.missingSkills.map((sk) => (
                <div
                  key={sk.name}
                  className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-950 dark:text-rose-200 text-xs flex items-center justify-between"
                >
                  <span className="font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                    {sk.name}
                  </span>
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-600 dark:text-rose-300">
                    {sk.importance || 'High'} Gap
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Suggestions Header */}
          <div className="space-y-3">
            <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-500" />
              AI Recommendations ({analysisData.recommendations.length})
            </h3>
            <div className="space-y-3">
              {analysisData.recommendations.map((rec) => (
                <RecommendationCard key={rec.id} recommendation={rec} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* AI Matched Job Recommendations */}
      <div className="glass-card rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-bold text-base text-slate-900 dark:text-white flex items-center gap-2">
              <Briefcase className="w-5 h-5 text-indigo-500" />
              Curated AI Job Matches
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Roles recommended based on your candidate profile vectors
            </p>
          </div>
          <Link
            to="/report"
            className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 hover:underline flex items-center gap-1"
          >
            View Full Report
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {analysisData.jobRecommendations.map((job) => (
            <div
              key={job.id}
              className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-3 flex flex-col justify-between hover:border-indigo-500 transition-colors"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`w-8 h-8 rounded-lg ${job.logoBg} text-white font-bold text-xs flex items-center justify-center`}>
                    {job.company.charAt(0)}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-bold border border-emerald-500/20">
                    {job.matchScore}% Match
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{job.title}</h4>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-0.5">
                    <Building2 className="w-3 h-3" /> {job.company}
                  </p>
                </div>
              </div>

              <div className="space-y-2 text-[11px] text-slate-600 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-700">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-indigo-600 dark:text-indigo-400">
                  <DollarSign className="w-3 h-3" />
                  <span>{job.salaryRange}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
