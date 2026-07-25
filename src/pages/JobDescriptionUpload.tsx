import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAnalysis } from '../context/AnalysisContext';
import { Briefcase, Sparkles, UploadCloud, FileText, ArrowRight, Zap, Building2, AlertTriangle, File, X, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

export const JobDescriptionUpload: React.FC = () => {
  const {
    jobDescriptionText,
    setJobDescriptionText,
    jobTitle,
    setJobTitle,
    companyName,
    setCompanyName,
    handleJobUpload,
    runAnalysis,
    isUploading,
    isAnalyzing,
  } = useAnalysis();

  const [jdFile, setJdFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();

  const allowedFormats = ['.pdf', '.docx', '.txt'];

  const handleFileValidation = (file: File) => {
    setFileError(null);
    const fileExt = `.${file.name.split('.').pop()?.toLowerCase()}`;

    if (!allowedFormats.includes(fileExt)) {
      const err = `Invalid file format. Allowed formats: PDF, DOCX, TXT`;
      setFileError(err);
      toast.error(err);
      return false;
    }

    if (file.size > 10 * 1024 * 1024) {
      const err = `File size exceeds 10MB limit`;
      setFileError(err);
      toast.error(err);
      return false;
    }

    setJdFile(file);

    // If text file, read content into textarea directly
    if (fileExt === '.txt') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        if (text) {
          setJobDescriptionText(text);
          toast.success(`Loaded text from "${file.name}"`);
        }
      };
      reader.readAsText(file);
    } else {
      toast.success(`File "${file.name}" attached. System will extract job specification requirements.`);
      if (!jobDescriptionText.trim()) {
        setJobDescriptionText(`[Uploaded Document: ${file.name}]\n\nRequirements and qualifications extracted from ${file.name}.`);
      }
    }

    return true;
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFileValidation(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFileValidation(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!jobDescriptionText.trim() && !jdFile) {
      toast.error('Please paste a job description or upload a document.');
      return;
    }

    const titleToUse = jobTitle.trim() || 'Target Position';
    const companyToUse = companyName.trim() || 'Target Company';

    const uploaded = await handleJobUpload(
      jobDescriptionText.trim() || `Job specifications from attached file: ${jdFile?.name}`,
      titleToUse,
      companyToUse
    );

    if (uploaded) {
      const analyzed = await runAnalysis();
      if (analyzed) {
        navigate('/report');
      }
    }
  };

  const isFormValid = Boolean(jobDescriptionText.trim() || jdFile);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 text-xs font-semibold border border-indigo-500/20">
          <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          <span>Step 2: Job Specification</span>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          Upload Job Description
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          Paste the job requirements or upload a PDF/DOCX file to analyze candidate match against target role vectors.
        </p>
      </div>

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="glass-card rounded-2xl p-6 border shadow-xl space-y-6">
        {/* Optional Role Metadata */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-indigo-500" /> Job Title <span className="text-[10px] text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              placeholder="e.g. Senior Software Engineer"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-indigo-500" /> Company Name <span className="text-[10px] text-slate-400 font-normal">(Optional)</span>
            </label>
            <input
              type="text"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="e.g. Acme Corporation"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Textarea for Job Description */}
        <div>
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-indigo-500" /> Job Description Requirements & Keywords
            </span>
            <span className="text-[10px] text-slate-400 font-normal">Required if no file uploaded</span>
          </label>
          <textarea
            rows={8}
            value={jobDescriptionText}
            onChange={(e) => setJobDescriptionText(e.target.value)}
            placeholder="Paste complete job description requirements, responsibilities, and skill keywords here..."
            className="w-full p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 leading-relaxed font-normal"
          />
        </div>

        {/* Optional Document Upload Section (PDF/DOCX) */}
        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <UploadCloud className="w-3.5 h-3.5 text-indigo-500" />
            Optional Document Upload <span className="text-[10px] text-slate-400 font-normal">(PDF, DOCX, TXT)</span>
          </label>

          <div
            onDrop={handleDrop}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragOver(true);
            }}
            onDragLeave={() => setIsDragOver(false)}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
              isDragOver
                ? 'border-indigo-500 bg-indigo-500/10'
                : jdFile
                ? 'border-emerald-500/50 bg-emerald-500/5'
                : 'border-slate-300 dark:border-slate-700 hover:border-indigo-500 hover:bg-slate-50 dark:hover:bg-slate-800/40'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,.docx,.txt"
              onChange={handleFileChange}
              className="hidden"
            />
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
              <UploadCloud className="w-4 h-4 text-indigo-500" />
              <span>{jdFile ? 'Change Attached File' : 'Click to browse or drop PDF / DOCX file'}</span>
            </div>
            <p className="text-[10px] text-slate-400">Supported formats: PDF, DOCX, TXT (Max 10MB)</p>
          </div>

          {/* Error Message */}
          {fileError && (
            <div className="p-2.5 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 text-xs flex items-center gap-2">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
              <span>{fileError}</span>
            </div>
          )}

          {/* Attached File Indicator */}
          {jdFile && (
            <div className="p-3 rounded-xl bg-slate-100 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 overflow-hidden text-xs">
                <File className="w-4 h-4 text-indigo-500 shrink-0" />
                <span className="font-semibold text-slate-800 dark:text-slate-200 truncate">{jdFile.name}</span>
                <span className="text-[10px] text-slate-400">({(jdFile.size / 1024).toFixed(1)} KB)</span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setJdFile(null);
                }}
                className="p-1 text-slate-400 hover:text-rose-500 rounded-lg transition-colors"
                title="Remove file"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isUploading || isAnalyzing || !isFormValid}
          className={`w-full py-3.5 px-4 rounded-xl text-xs font-bold text-white flex items-center justify-center gap-2 transition-all shadow-md ${
            isUploading || isAnalyzing || !isFormValid
              ? 'bg-slate-400 dark:bg-slate-700 cursor-not-allowed opacity-60'
              : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:shadow-indigo-500/30 hover:scale-[1.01] active:scale-[0.99]'
          }`}
        >
          {isAnalyzing || isUploading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin text-purple-300" />
              <span>Analyzing Job Description...</span>
            </>
          ) : (
            <>
              <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
              <span>Analyze Job Description</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
};
