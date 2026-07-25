import React from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface ScoreCardProps {
  title: string;
  score: number;
  maxScore?: number;
  icon: LucideIcon;
  subtitle?: string;
  badgeText?: string;
  colorScheme?: 'blue' | 'purple' | 'emerald' | 'amber';
}

export const ScoreCard: React.FC<ScoreCardProps> = ({
  title,
  score,
  maxScore = 100,
  icon: Icon,
  subtitle,
  badgeText,
  colorScheme = 'blue',
}) => {
  const percentage = Math.round((score / maxScore) * 100);
  const strokeDashoffset = 283 - (283 * percentage) / 100;

  const colorStyles = {
    blue: {
      gradient: 'from-blue-600 to-indigo-600',
      stroke: 'text-blue-500',
      bgGlow: 'shadow-blue-500/10 border-blue-500/20',
      text: 'text-blue-600 dark:text-blue-400',
      badge: 'bg-blue-500/10 text-blue-600 border-blue-500/20',
    },
    purple: {
      gradient: 'from-purple-600 to-pink-600',
      stroke: 'text-purple-500',
      bgGlow: 'shadow-purple-500/10 border-purple-500/20',
      text: 'text-purple-600 dark:text-purple-400',
      badge: 'bg-purple-500/10 text-purple-600 border-purple-500/20',
    },
    emerald: {
      gradient: 'from-emerald-600 to-teal-600',
      stroke: 'text-emerald-500',
      bgGlow: 'shadow-emerald-500/10 border-emerald-500/20',
      text: 'text-emerald-600 dark:text-emerald-400',
      badge: 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20',
    },
    amber: {
      gradient: 'from-amber-500 to-orange-600',
      stroke: 'text-amber-500',
      bgGlow: 'shadow-amber-500/10 border-amber-500/20',
      text: 'text-amber-600 dark:text-amber-400',
      badge: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
    },
  }[colorScheme];

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className={`glass-card rounded-2xl p-5 shadow-lg border relative overflow-hidden flex flex-col justify-between ${colorStyles.bgGlow}`}
    >
      {/* Background radial accent */}
      <div className={`absolute -right-10 -bottom-10 w-32 h-32 rounded-full bg-gradient-to-tr ${colorStyles.gradient} opacity-10 blur-2xl pointer-events-none`} />

      {/* Top Header */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2.5">
          <div className={`p-2 rounded-xl bg-gradient-to-tr ${colorStyles.gradient} text-white shadow-md`}>
            <Icon className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm text-slate-800 dark:text-slate-100">{title}</h3>
            {subtitle && <p className="text-[11px] text-slate-500 dark:text-slate-400">{subtitle}</p>}
          </div>
        </div>
        {badgeText && (
          <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold border uppercase tracking-wider ${colorStyles.badge}`}>
            {badgeText}
          </span>
        )}
      </div>

      {/* Circular Progress & Numerical Metric */}
      <div className="flex items-center justify-between pt-2">
        <div>
          <div className="flex items-baseline gap-1">
            <span className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
              {score}
            </span>
            <span className="text-xs text-slate-400 font-medium">/{maxScore}</span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {percentage >= 90 ? 'Excellent Match' : percentage >= 75 ? 'Strong Potential' : 'Needs Optimization'}
          </p>
        </div>

        {/* Circular SVG Gauge */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          <svg className="w-20 h-20 -rotate-90 transform">
            <circle
              cx="40"
              cy="40"
              r="32"
              stroke="currentColor"
              strokeWidth="6"
              className="text-slate-200 dark:text-slate-800"
              fill="transparent"
            />
            <motion.circle
              cx="40"
              cy="40"
              r="32"
              stroke="currentColor"
              strokeWidth="6"
              strokeDasharray="201"
              initial={{ strokeDashoffset: 201 }}
              animate={{ strokeDashoffset: 201 - (201 * percentage) / 100 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              strokeLinecap="round"
              className={colorStyles.stroke}
              fill="transparent"
            />
          </svg>
          <span className={`absolute font-bold text-xs ${colorStyles.text}`}>
            {percentage}%
          </span>
        </div>
      </div>
    </motion.div>
  );
};
