import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Recommendation } from '../types';
import { Sparkles, CheckCircle2, ChevronDown, ChevronUp, AlertCircle, ArrowRight, Lightbulb } from 'lucide-react';

interface RecommendationCardProps {
  recommendation: Recommendation;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ recommendation }) => {
  const [expanded, setExpanded] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const impactStyles = {
    High: {
      badge: 'bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/30',
      icon: 'text-rose-500',
      border: 'hover:border-rose-500/40',
    },
    Medium: {
      badge: 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30',
      icon: 'text-amber-500',
      border: 'hover:border-amber-500/40',
    },
    Low: {
      badge: 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30',
      icon: 'text-blue-500',
      border: 'hover:border-blue-500/40',
    },
  }[recommendation.impactLevel];

  return (
    <motion.div
      layout
      className={`glass-card rounded-2xl p-5 border shadow-sm transition-all duration-200 ${
        isCompleted ? 'opacity-60 bg-slate-50/50 dark:bg-slate-900/30 border-emerald-500/30' : impactStyles.border
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        {/* Checkbox and Header Info */}
        <div className="flex items-start gap-3">
          <button
            onClick={() => setIsCompleted(!isCompleted)}
            className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
              isCompleted
                ? 'bg-emerald-500 border-emerald-500 text-white'
                : 'border-slate-300 dark:border-slate-600 hover:border-indigo-500'
            }`}
            title={isCompleted ? 'Mark as incomplete' : 'Mark as done'}
          >
            {isCompleted && <CheckCircle2 className="w-3.5 h-3.5" />}
          </button>

          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border uppercase tracking-wider ${impactStyles.badge}`}>
                {recommendation.impactLevel} Impact
              </span>
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-medium">
                {recommendation.category}
              </span>
            </div>

            <h4 className={`font-bold text-sm text-slate-900 dark:text-white ${isCompleted ? 'line-through text-slate-400' : ''}`}>
              {recommendation.title}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {recommendation.description}
            </p>
          </div>
        </div>

        {/* Expand toggle */}
        {(recommendation.exampleBefore || recommendation.exampleAfter) && (
          <button
            onClick={() => setExpanded(!expanded)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors shrink-0"
            aria-label="Toggle details"
          >
            {expanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Actionable Step Banner */}
      <div className="mt-3.5 p-3 rounded-xl bg-indigo-50/80 dark:bg-indigo-950/40 border border-indigo-200/60 dark:border-indigo-900/50 flex items-start gap-2.5">
        <Lightbulb className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
        <div className="text-xs text-indigo-950 dark:text-indigo-200 font-medium">
          <span className="font-bold">Action Item: </span>
          {recommendation.actionableStep}
        </div>
      </div>

      {/* Expandable Before & After Example */}
      <AnimatePresence>
        {expanded && (recommendation.exampleBefore || recommendation.exampleAfter) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 space-y-2 overflow-hidden"
          >
            <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-purple-400" /> AI Resume Optimizer Example
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs">
              {recommendation.exampleBefore && (
                <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-950 dark:text-rose-200">
                  <span className="font-bold text-[10px] text-rose-600 uppercase block mb-1">Before:</span>
                  <p className="italic">"{recommendation.exampleBefore}"</p>
                </div>
              )}
              {recommendation.exampleAfter && (
                <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-950 dark:text-emerald-200">
                  <span className="font-bold text-[10px] text-emerald-600 uppercase block mb-1">After (Optimized):</span>
                  <p className="font-medium">"{recommendation.exampleAfter}"</p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
