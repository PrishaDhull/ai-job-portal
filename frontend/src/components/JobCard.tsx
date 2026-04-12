'use client';

import { Briefcase, MapPin, DollarSign, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface JobCardProps {
  job: {
    id: string | number;
    title: string;
    description: string;
    location: string;
    company_name?: string;
    recruiter_name?: string;
    salary?: string;
    match_score?: number;
  };
  isApplied: boolean;
  isApplying: boolean;
  onApply: (jobId: string | number) => void;
}

export default function JobCard({ job, isApplied, isApplying, onApply }: JobCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-blue-50/50 hover:border-blue-100 transition-all group"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="space-y-1">
          <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">{job.title}</h3>
          <p className="text-blue-600 font-bold text-sm tracking-wide flex items-center">
            <Briefcase size={14} className="mr-2" />
            {job.company_name || 'Open Opportunity'}
          </p>
          {job.recruiter_name && (
            <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">
              Posted by {job.recruiter_name}
            </p>
          )}
        </div>
        {job.match_score !== undefined && (
          <div className="bg-gradient-to-tr from-blue-50 to-indigo-50 px-4 py-2 rounded-2xl border border-blue-100 flex flex-col items-center">
            <div className="flex items-center space-x-1.5 mb-1">
              <Sparkles size={14} className="text-blue-600" />
              <span className="text-xs font-black text-blue-800 uppercase">AI Match</span>
            </div>
            <span className="text-2xl font-black text-blue-700">{job.match_score}%</span>
          </div>
        )}
      </div>

      <p className="text-slate-600 line-clamp-3 mb-6 leading-relaxed font-medium">
        {job.description}
      </p>

      <div className="flex flex-wrap gap-4 text-slate-500 text-sm mb-8 font-semibold">
        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
          <MapPin size={16} className="text-slate-400 font-bold" />
          <span>{job.location}</span>
        </div>
        <div className="flex items-center space-x-2 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-100">
          <DollarSign size={16} className="text-slate-400 font-bold" />
          <span>{job.salary || 'Competitive'}</span>
        </div>
      </div>

      <div className="pt-6 border-t border-slate-100">
        {isApplied ? (
          <div className="w-full flex items-center justify-center space-x-3 py-4 bg-green-50 text-green-700 rounded-2xl font-black text-lg border-2 border-green-200">
            <CheckCircle2 size={24} />
            <span>Applied</span>
          </div>
        ) : (
          <button
            onClick={() => onApply(job.id)}
            disabled={isApplying}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg hover:shadow-blue-200 flex items-center justify-center space-x-2 text-lg active:scale-95 disabled:opacity-50"
          >
            {isApplying ? (
              <Loader2 className="animate-spin" size={24} />
            ) : (
              <span>Apply Now</span>
            )}
          </button>
        )}
      </div>
    </motion.div>
  );
}
