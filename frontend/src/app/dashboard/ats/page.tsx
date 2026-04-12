'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import MatchScoreCard from '@/components/MatchScoreCard';
import ATSBreakdownCard from '@/components/ATSBreakdownCard';
import { 
  BarChart3, 
  ChevronRight, 
  Search, 
  Loader2, 
  Target, 
  BrainCircuit, 
  Wrench, 
  AlertCircle,
  Activity,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ATSResult {
  score: number;
  breakdown: {
    semantic_match: number;
    skills_match: number;
    keyword_match: number;
  };
  suggestions: string[];
}

interface Job {
  id: string;
  title: string;
  company: string;
}

export default function ATSScorePage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<string>('');
  const [scoreData, setScoreData] = useState<ATSResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    if (scoreData) {
      console.log('Current scoreData state:', scoreData);
    }
  }, [scoreData]);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs');
      setJobs(response.data);
    } catch (err) {
      setError('Failed to load jobs.');
    }
  };

  const getScore = async () => {
    if (!selectedJob) return;

    setLoading(true);
    setScoreData(null);
    setError('');

    try {
      const response = await api.get(`/candidate/ats-score/${selectedJob}`);
      console.log('API Response Data:', response.data);
      setScoreData(response.data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to fetch ATS score. Make sure you have uploaded a resume.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 leading-tight tracking-tight">AI Resume Score</h1>
        <p className="text-slate-500 mt-2 text-lg">Compare your resume against specific job requirements.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
          <select
            className="w-full pl-12 pr-10 py-4 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 appearance-none font-bold text-slate-800 transition-all shadow-sm shadow-slate-100"
            value={selectedJob}
            onChange={(e) => setSelectedJob(e.target.value)}
          >
            <option value="" className="font-bold">Select a job position...</option>
            {jobs.map((job) => (
              <option key={job.id} value={job.id} className="font-medium">{job.title}</option>
            ))}
          </select>
          <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none rotate-90" size={18} />
        </div>
        <button
          onClick={getScore}
          disabled={!selectedJob || loading}
          className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-200/50 disabled:opacity-50 active:scale-95 flex items-center justify-center space-x-2"
        >
          {loading ? <Loader2 className="animate-spin" size={24} /> : (
            <>
              <Activity size={24} />
              <span>Get ATS Score</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-6 bg-red-50 text-red-700 border border-red-100 rounded-3xl flex items-start space-x-4 shadow-lg shadow-red-50/50"
          >
            <AlertCircle className="shrink-0 mt-1" size={24} />
            <div className="font-bold leading-relaxed">{error}</div>
          </motion.div>
        )}

        {scoreData && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <MatchScoreCard score={scoreData.score} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <ATSBreakdownCard 
                label="Semantic Match" 
                score={scoreData.breakdown?.semantic_match || 0} 
                icon={BrainCircuit}
                color={{ bg: 'bg-indigo-50', text: 'text-indigo-600', gradient: 'bg-indigo-500' }}
              />
              <ATSBreakdownCard 
                label="Skills Match" 
                score={scoreData.breakdown?.skills_match || 0} 
                icon={Wrench}
                color={{ bg: 'bg-emerald-50', text: 'text-emerald-600', gradient: 'bg-emerald-500' }}
              />
              <ATSBreakdownCard 
                label="Keywords" 
                score={scoreData.breakdown?.keyword_match || 0} 
                icon={Target}
                color={{ bg: 'bg-amber-50', text: 'text-amber-600', gradient: 'bg-amber-500' }}
              />
            </div>

            <div className="bg-white p-10 rounded-3xl border border-slate-100 shadow-sm">
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center space-x-3">
                <ChevronRight size={24} className="text-blue-600" />
                <span>Personalized Recommendations</span>
              </h3>
              <div className="space-y-4">
                {scoreData.suggestions?.map((suggestion, idx) => (
                  <div key={idx} className="flex items-start space-x-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-blue-300 transition-all hover:bg-white hover:shadow-md hover:scale-[1.01]">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 font-black text-sm group-hover:bg-blue-600 group-hover:text-white transition-colors">
                      {idx + 1}
                    </div>
                    <p className="text-slate-700 font-bold text-lg pt-0.5">{suggestion}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}