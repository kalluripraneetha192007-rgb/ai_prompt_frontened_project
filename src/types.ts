export interface SkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'DevOps' | 'AI/ML' | 'Soft Skills' | 'Database' | 'Other';
  matched: boolean;
  proficiencyScore: number; // 0-100
  requiredProficiency?: number; // 0-100
  importance?: 'High' | 'Medium' | 'Low';
}

export interface Recommendation {
  id: string;
  category: 'Resume Formatting' | 'Missing Keyword' | 'Experience Highlight' | 'Project Addition' | 'Impact Metric';
  title: string;
  description: string;
  impactLevel: 'High' | 'Medium' | 'Low';
  actionableStep: string;
  exampleBefore?: string;
  exampleAfter?: string;
}

export interface JobRecommendation {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string; // Full-time, Remote, etc.
  salaryRange: string;
  matchScore: number;
  matchingSkills: string[];
  missingKeySkills: string[];
  logoBg: string;
}

export interface AnalysisData {
  id: string;
  candidateName: string;
  candidateTitle: string;
  resumeFileName: string;
  resumeUploadDate: string;
  jobTitle: string;
  companyName: string;
  
  // Scores
  resumeScore: number; // 0-100
  jobMatchScore: number; // 0-100
  atsScore: number; // 0-100
  
  // Experience & Education
  yearsOfExperience: number;
  educationLevel: string;
  projectCount: number;
  
  // Skills
  skillsFound: SkillItem[];
  missingSkills: SkillItem[];
  
  // AI Insights
  summary: string;
  recommendations: Recommendation[];
  jobRecommendations: JobRecommendation[];
  
  // Chart Data
  categoryScores: {
    category: string;
    resume: number;
    jobRequirement: number;
  }[];
  experienceBreakdown: {
    period: string;
    level: string;
    growth: number;
  }[];
}

export interface ApiUploadResponse {
  success: boolean;
  message: string;
  fileId?: string;
  fileName?: string;
  fileSize?: string;
  extractedTextPreview?: string;
}

export interface ApiAnalyzePayload {
  resumeId?: string;
  jobDescriptionText?: string;
  jobId?: string;
}
