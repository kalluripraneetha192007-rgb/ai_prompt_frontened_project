import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Cell,
} from 'recharts';
import { SkillItem } from '../types';
import { BarChart3, PieChart, Layers } from 'lucide-react';

interface SkillChartProps {
  skillsFound: SkillItem[];
  missingSkills?: SkillItem[];
  categoryScores?: { category: string; resume: number; jobRequirement: number }[];
}

export const SkillChart: React.FC<SkillChartProps> = ({ skillsFound, categoryScores }) => {
  const [chartType, setChartType] = useState<'bar' | 'radar'>('bar');

  // Prepare skill dataset
  const skillData = skillsFound.slice(0, 8).map((sk) => ({
    name: sk.name.length > 14 ? `${sk.name.substring(0, 12)}...` : sk.name,
    Candidate: sk.proficiencyScore,
    Required: sk.requiredProficiency || 85,
    category: sk.category,
  }));

  const categoryData = categoryScores || [
    { category: 'Frontend', resume: 95, jobRequirement: 90 },
    { category: 'Backend', resume: 88, jobRequirement: 85 },
    { category: 'AI / ML', resume: 86, jobRequirement: 85 },
    { category: 'DevOps', resume: 70, jobRequirement: 85 },
    { category: 'Database', resume: 84, jobRequirement: 80 },
    { category: 'Soft Skills', resume: 92, jobRequirement: 88 },
  ];

  return (
    <div className="glass-card rounded-2xl p-5 shadow-lg border border-slate-200/80 dark:border-slate-800/80 space-y-4">
      {/* Chart Control Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200/80 dark:border-slate-800/80 pb-3">
        <div>
          <h3 className="font-bold text-sm text-slate-900 dark:text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-indigo-500" />
            Skill Gap & Proficiency Analytics
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Compare candidate skill levels against target job requirements
          </p>
        </div>

        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800/80 p-1 rounded-xl self-start sm:self-auto border border-slate-200/60 dark:border-slate-700/60">
          <button
            onClick={() => setChartType('bar')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              chartType === 'bar'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            Bar View
          </button>
          <button
            onClick={() => setChartType('radar')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
              chartType === 'radar'
                ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <PieChart className="w-3.5 h-3.5" />
            Radar View
          </button>
        </div>
      </div>

      {/* Recharts Container */}
      <div className="h-72 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === 'bar' ? (
            <BarChart data={skillData} margin={{ top: 10, right: 10, left: -20, bottom: 25 }}>
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#64748b' }}
                interval={0}
                angle={-20}
                textAnchor="end"
              />
              <YAxis tick={{ fontSize: 11, fill: '#64748b' }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  borderColor: 'rgba(99, 102, 241, 0.3)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                  boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.3)',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Bar dataKey="Candidate" fill="#6366f1" radius={[6, 6, 0, 0]} name="Candidate Level">
                {skillData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.Candidate >= entry.Required ? '#3b82f6' : '#a855f7'}
                  />
                ))}
              </Bar>
              <Bar dataKey="Required" fill="#334155" radius={[6, 6, 0, 0]} name="Required Level" />
            </BarChart>
          ) : (
            <RadarChart outerRadius={90} data={categoryData}>
              <PolarGrid stroke="#475569" strokeDasharray="3 3" />
              <PolarAngleAxis dataKey="category" tick={{ fill: '#94a3b8', fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fill: '#64748b', fontSize: 10 }} />
              <Radar
                name="Candidate Score"
                dataKey="resume"
                stroke="#6366f1"
                fill="#6366f1"
                fillOpacity={0.5}
              />
              <Radar
                name="Job Requirement"
                dataKey="jobRequirement"
                stroke="#ec4899"
                fill="#ec4899"
                fillOpacity={0.3}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'rgba(15, 23, 42, 0.9)',
                  borderRadius: '12px',
                  color: '#fff',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
            </RadarChart>
          )}
        </ResponsiveContainer>
      </div>
    </div>
  );
};
