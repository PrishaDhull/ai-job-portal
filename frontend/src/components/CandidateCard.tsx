'use client';

import { useState } from 'react';
import { 
  MapPin, 
  TrendingUp, 
  FileText, 
  User, 
  ChevronDown, 
  ChevronUp, 
  Wrench, 
  Rocket, 
  Download,
  Mail,
  CheckCircle2,
  XCircle,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import api from '@/lib/api';

interface CandidateCardProps {
  candidate: {
    application_id: number;
    status: string;
    candidate_name: string;
    email: string;
    match_score: number;
    location?: string;
    skills?: string;
    projects?: string;
    resume_text?: string;
    resume_url?: string;
  };
  index: number;
  onStatusUpdate?: (appId: number, newStatus: string) => void;
}

export default function CandidateCard({ candidate, index, onStatusUpdate }: CandidateCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleStatusChange = async (newStatus: 'accepted' | 'rejected') => {
    setIsUpdating(true);
    try {
      await api.patch(`/applications/${candidate.application_id}/status`, { status: newStatus });
      if (onStatusUpdate) {
        onStatusUpdate(candidate.application_id, newStatus);
      }
    } catch (err) {
      console.error('Failed to update status', err);
    } finally {
      setIsUpdating(false);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'accepted': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'rejected': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-slate-50 text-slate-600 border-slate-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'accepted': return <CheckCircle2 size={16} />;
      case 'rejected': return <XCircle size={16} />;
      default: return <Clock size={16} />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`group bg-white rounded-[2.5rem] shadow-sm border hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300 overflow-hidden ${
        candidate.status === 'accepted' ? 'border-emerald-200' : 
        candidate.status === 'rejected' ? 'border-red-200' : 'border-slate-100'
      }`}
    >
      <div className="p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-gradient-to-tr from-slate-100 to-slate-200 rounded-2xl flex items-center justify-center text-slate-500 font-black text-2xl group-hover:from-blue-600 group-hover:to-indigo-700 group-hover:text-white transition-all transform group-hover:scale-105 duration-300">
              {candidate.candidate_name[0]}
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-3">
                <h3 className="text-2xl font-black text-slate-900 leading-tight tracking-tight group-hover:text-blue-600 transition-colors uppercase">{candidate.candidate_name}</h3>
                <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border ${getStatusStyle(candidate.status)}`}>
                  {getStatusIcon(candidate.status)}
                  <span>{candidate.status}</span>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-slate-400 font-bold text-sm tracking-wide">
                <div className="flex items-center space-x-1.5 p-1 px-2.5 bg-slate-50 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <MapPin size={14} />
                  <span>{candidate.location || 'Remote'}</span>
                </div>
                <div className="flex items-center space-x-1.5 p-1 px-2.5 bg-slate-50 rounded-lg group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <Mail size={14} />
                  <span>{candidate.email}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row items-center gap-6 md:min-w-[500px]">
            <div className="flex-1 w-full space-y-3">
              <div className="flex justify-between items-center text-sm font-black uppercase tracking-widest text-slate-400">
                <span>AI Prediction</span>
                <span className="text-blue-600">{candidate.match_score}% Match</span>
              </div>
              <div className="w-full bg-slate-100 h-3.5 rounded-full overflow-hidden border border-slate-50">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${candidate.match_score}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                />
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="flex items-center justify-center p-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl font-bold transition-all active:scale-95"
                title={isExpanded ? 'Hide Details' : 'View Details'}
              >
                {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
              
              {candidate.status === 'pending' && (
                <>
                  <button
                    onClick={() => handleStatusChange('rejected')}
                    disabled={isUpdating}
                    className="px-6 py-4 bg-red-50 hover:bg-red-100 text-red-600 rounded-2xl font-black text-xs uppercase tracking-widest border border-red-100 transition-all active:scale-95 disabled:opacity-50"
                  >
                    Reject
                  </button>
                  <button
                    onClick={() => handleStatusChange('accepted')}
                    disabled={isUpdating}
                    className="px-6 py-4 bg-emerald-600 hover:bg-emerald-700 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-200 transition-all active:scale-95 disabled:opacity-50"
                  >
                    Accept
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="mt-8 pt-8 border-t border-slate-50 space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="flex items-center space-x-2 text-sm font-black text-slate-400 uppercase tracking-widest">
                    <Wrench size={16} className="text-blue-500" />
                    <span>Skills & Expertise</span>
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {candidate.skills?.split(',').map((skill, i) => (
                      <span key={i} className="px-3 py-1.5 bg-slate-50 text-slate-700 rounded-xl text-sm font-bold border border-slate-100">
                        {skill.trim()}
                      </span>
                    )) || <span className="text-slate-400 italic">No skills listed</span>}
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="flex items-center space-x-2 text-sm font-black text-slate-400 uppercase tracking-widest">
                    <Rocket size={16} className="text-blue-500" />
                    <span>Key Projects</span>
                  </h4>
                  <p className="text-slate-600 font-medium leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    {candidate.projects || 'No projects listed'}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="flex items-center space-x-2 text-sm font-black text-slate-400 uppercase tracking-widest">
                    <FileText size={16} className="text-blue-500" />
                    <span>Resume Content</span>
                  </h4>
                  {candidate.resume_url && (
                    <a 
                      href={`http://localhost:8000/${candidate.resume_url}`} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 font-black text-xs uppercase tracking-widest"
                    >
                      <Download size={14} />
                      <span>Download PDF</span>
                    </a>
                  )}
                </div>
                
                {candidate.resume_text ? (
                  <div className="bg-slate-900 text-slate-300 p-8 rounded-[2rem] max-h-64 overflow-y-auto font-mono text-sm leading-relaxed scrollbar-thin scrollbar-thumb-slate-700">
                    <div className="whitespace-pre-wrap opacity-80">
                      {candidate.resume_text}
                    </div>
                  </div>
                ) : (
                  <div className="p-8 bg-slate-50 rounded-[2rem] border border-dashed border-slate-200 text-center text-slate-400 font-bold">
                    Plain text resume preview not available
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
