import React from 'react';
import { Sparkles, BrainCircuit, Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  message?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  message = 'AI Engine is analyzing document structure & matching skill vectors...',
}) => {
  return (
    <div className="flex flex-col items-center justify-center p-12 text-center space-y-4">
      <div className="relative w-16 h-16 flex items-center justify-center">
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-600 to-purple-600 animate-spin opacity-80 blur-xs" />
        <div className="relative w-14 h-14 bg-slate-950 rounded-xl flex items-center justify-center text-indigo-400">
          <BrainCircuit className="w-7 h-7 animate-pulse" />
        </div>
      </div>
      <div className="space-y-1">
        <h4 className="font-bold text-sm text-slate-800 dark:text-slate-100 flex items-center justify-center gap-1.5">
          <Sparkles className="w-4 h-4 text-purple-400" />
          Processing AI Request
        </h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm">
          {message}
        </p>
      </div>
    </div>
  );
};
