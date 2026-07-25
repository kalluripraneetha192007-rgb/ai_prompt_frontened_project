import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAnalysis } from '../context/AnalysisContext';
import { UploadCard } from '../components/UploadCard';
import { FileText, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export const ResumeUpload: React.FC = () => {
  const { handleResumeUpload, isUploading, uploadProgress, uploadedFileName } = useAnalysis();
  const navigate = useNavigate();

  const onFileSelect = async (file: File) => {
    const success = await handleResumeUpload(file);
    if (success) {
      setTimeout(() => {
        navigate('/upload-jd');
      }, 600);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/20">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Step 1: Resume Upload</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Upload Candidate Resume
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Our AI parser extracts skills, experience years, education, and formatting metadata from PDF and DOCX documents.
        </p>
      </div>

      {/* Main Upload Card */}
      <UploadCard
        title="Select or Drop Resume File"
        description="Supported formats: PDF, DOCX (Max 10MB)"
        acceptedFormats={['.pdf', '.docx']}
        maxSizeMB={10}
        onFileSelect={onFileSelect}
        isUploading={isUploading}
        uploadProgress={uploadProgress}
      />

      {/* Status banner if file already uploaded */}
      {uploadedFileName && (
        <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-950 dark:text-emerald-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Active Resume Loaded: <strong>{uploadedFileName}</strong></span>
          </div>
          <button
            onClick={() => navigate('/upload-jd')}
            className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 transition-colors flex items-center gap-1"
          >
            Proceed to Job Description <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Feature Highlights Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
        <div className="p-4 rounded-2xl glass-card border space-y-1.5">
          <div className="w-8 h-8 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xs">
            01
          </div>
          <h4 className="font-bold text-xs text-slate-900 dark:text-white">Instant Parsing</h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Extracts structural text and skill nodes in less than 200ms.
          </p>
        </div>

        <div className="p-4 rounded-2xl glass-card border space-y-1.5">
          <div className="w-8 h-8 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-bold text-xs">
            02
          </div>
          <h4 className="font-bold text-xs text-slate-900 dark:text-white">ATS Compliance</h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Checks font structures, column layouts, and standard header tags.
          </p>
        </div>

        <div className="p-4 rounded-2xl glass-card border space-y-1.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold text-xs">
            03
          </div>
          <h4 className="font-bold text-xs text-slate-900 dark:text-white">Data Privacy</h4>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            Files are processed strictly for vector matching with zero data resale.
          </p>
        </div>
      </div>
    </div>
  );
};
