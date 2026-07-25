import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Sparkles,
  FileText,
  Briefcase,
  BarChart3,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Bot,
  Brain,
  Cpu,
  TrendingUp,
  Target,
  FileCheck,
} from 'lucide-react';

export const Home: React.FC = () => {
  const features = [
    {
      icon: Target,
      title: 'Precision AI Match Scoring',
      description: 'Advanced NLP vector comparisons evaluate candidate skills against job requirements with 98.4% accuracy.',
    },
    {
      icon: FileCheck,
      title: 'ATS Resume Optimization',
      description: 'Instant feedback on formatting, missing keywords, and section structure to pass automated recruiter screening.',
    },
    {
      icon: Brain,
      title: 'Skill Gap Matrix',
      description: 'Identify exact missing technical proficiencies and receive tailored before/after bullet point improvements.',
    },
    {
      icon: TrendingUp,
      title: 'Career & Job Recommendations',
      description: 'Curated job opportunities dynamically matched to your verified skillset and experience scale.',
    },
  ];

  const steps = [
    { num: '01', title: 'Upload Resume', desc: 'Drag and drop PDF or DOCX format resume' },
    { num: '02', title: 'Paste Job Description', desc: 'Add target job posting details or sample JD' },
    { num: '03', title: 'AI Neural Matching', desc: 'Deep vector parsing computes match scores & skill gaps' },
    { num: '04', title: 'Export Insights', desc: 'Download PDF report & receive actionable bullet suggestions' },
  ];

  return (
    <div className="space-y-16 pb-12">
      {/* Hero Section */}
      <section className="relative pt-6 pb-12 overflow-hidden">
        {/* Background Glowing Orbs */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/20 to-purple-600/20 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 text-center space-y-8 relative z-10">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-600 dark:text-indigo-300 text-xs font-semibold"
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
            <span>Next-Gen AI Resume & Job Analyzer</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-[1.15]"
          >
            Match Your Resume to Target Jobs with{' '}
            <span className="gradient-text">AI Precision</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-slate-600 dark:text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            Upload your resume, paste any job description, and receive instant ATS scores, skill gap analytics, and AI-powered resume enhancement recommendations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2"
          >
            <Link
              to="/upload-resume"
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white font-bold text-sm shadow-xl shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              Upload Resume & Get Started
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-7 py-4 rounded-2xl glass-card text-slate-800 dark:text-slate-200 font-bold text-sm border border-slate-300/80 dark:border-slate-700/80 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
            >
              <BarChart3 className="w-4 h-4 text-indigo-500" />
              Explore Sample Dashboard
            </Link>
          </motion.div>

          {/* AI Interactive Preview Graphic Illustration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="pt-8 max-w-4xl mx-auto"
          >
            <div className="glass-card-glow rounded-3xl p-6 md:p-8 border relative shadow-2xl text-left overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800/80 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 ml-2">
                    MatchAI Neural Studio v1.2
                  </span>
                </div>
                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-indigo-500/10 text-indigo-500 border border-indigo-500/20">
                  Real-time Matching Active
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Score Widget */}
                <div className="p-4 rounded-2xl bg-slate-900/90 text-white border border-slate-800 shadow-md">
                  <span className="text-xs text-slate-400 block mb-1">Target Role Match</span>
                  <div className="text-3xl font-extrabold text-emerald-400">92%</div>
                  <div className="text-[10px] text-slate-400 mt-2 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" /> 10 Key Skills Matched
                  </div>
                </div>

                {/* Skill Chips */}
                <div className="p-4 rounded-2xl bg-slate-900/90 text-white border border-slate-800 shadow-md col-span-1 md:col-span-2">
                  <span className="text-xs text-slate-400 block mb-2">Detected Stack Vector</span>
                  <div className="flex flex-wrap gap-1.5">
                    {['React.js', 'TypeScript', 'Node.js', 'Tailwind', 'LLMs', 'RAG'].map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-medium"
                      >
                        ✓ {s}
                      </span>
                    ))}
                    {['AWS Serverless'].map((s) => (
                      <span
                        key={s}
                        className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-300 border border-rose-500/30 text-xs font-medium"
                      >
                        ⚠ Missing: {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Feature Grid Section */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="text-center space-y-2 mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            Engineered for Modern Tech Candidates
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Comprehensive resume optimization and AI insights to help you land interviews faster.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * idx }}
                whileHover={{ y: -5 }}
                className="glass-card rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-3"
              >
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-purple-600 p-0.5 shadow-md shadow-indigo-500/20">
                  <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center text-indigo-400">
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
                <h3 className="font-bold text-base text-slate-900 dark:text-white">{feat.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* How It Works Section */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="glass-card rounded-3xl p-8 border shadow-xl bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white space-y-8">
          <div className="text-center space-y-2">
            <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-semibold border border-indigo-500/30 uppercase tracking-wider">
              Step-By-Step Workflow
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">How MatchAI Works</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step) => (
              <div key={step.num} className="p-5 rounded-2xl bg-slate-800/60 border border-slate-700/60 space-y-2">
                <span className="text-3xl font-extrabold text-indigo-400 block">{step.num}</span>
                <h4 className="font-bold text-sm text-slate-100">{step.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
