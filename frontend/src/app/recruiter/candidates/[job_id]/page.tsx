'use client';

import { useEffect, useState, use } from 'react';
import api from '@/lib/api';
import CandidateCard from '@/components/CandidateCard';
import { 
  Loader2, 
  ChevronLeft, 
  Search, 
  ArrowUpDown, 
  Sparkles,
  UserX
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Candidate {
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
}

export default function CandidateListPage({ params }: { params: Promise<{ job_id: string }> }) {
  const { job_id } = use(params);
  const [candidates, setCandidates] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<'score' | 'name'>('score');

  useEffect(() => {
    fetchCandidates();
  }, [job_id]);

  const fetchCandidates = async () => {
    try {
      const response = await api.get(`/jobs/${job_id}/candidates`);
      const sorted = response.data.sort((a: Candidate, b: Candidate) => b.match_score - a.match_score);
      setCandidates(sorted);
    } catch (err) {
      console.error('Failed to fetch candidates', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = (appId: number, newStatus: string) => {
    setCandidates(prev => prev.map(c => 
      c.application_id === appId ? { ...c, status: newStatus } : c
    ));
  };

  const filteredCandidates = candidates
    .filter(c => c.candidate_name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'score') return b.match_score - a.match_score;
      return a.candidate_name.localeCompare(b.candidate_name);
    });

  if (loading) {
    return (
      <div className="flex flex-col space-y-6 max-w-7xl mx-auto p-10 pt-20">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-40 w-full bg-slate-200 animate-pulse rounded-[2.5rem]" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <Link href="/recruiter" className="inline-flex items-center space-x-3 text-slate-400 hover:text-blue-600 font-bold transition-all group uppercase tracking-widest text-xs">
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
        <span>Back to Jobs Hub</span>
      </Link>

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 leading-tight tracking-tight uppercase">Applied Candidates</h1>
          <p className="text-slate-500 mt-2 text-xl font-medium opacity-80 font-bold tracking-tight">Total Applicants: <span className="text-blue-600">{candidates.length}</span></p>
        </div>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative group min-w-[300px]">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search candidates..." 
              className="w-full pl-12 pr-6 py-4 bg-white rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all shadow-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button 
            onClick={() => setSortBy(sortBy === 'score' ? 'name' : 'score')}
            className="flex items-center justify-center space-x-3 px-8 py-4 bg-white border border-slate-100 rounded-2xl font-bold hover:bg-slate-50 transition-all text-slate-700 shadow-sm"
          >
            <ArrowUpDown size={20} className="text-blue-500" />
            <span>Sort by {sortBy === 'score' ? 'Score' : 'Name'}</span>
          </button>
        </div>
      </div>

      {filteredCandidates.length > 0 ? (
        <div className="space-y-6">
          {filteredCandidates.map((candidate, index) => (
            <CandidateCard 
              key={candidate.application_id} 
              candidate={candidate} 
              index={index} 
              onStatusUpdate={handleStatusUpdate}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-32 bg-white rounded-[4rem] border-2 border-dashed border-slate-200 text-slate-400 space-y-8">
          <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-200">
            <UserX size={48} />
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-black text-slate-800 uppercase tracking-tighter mb-2">No applications yet</h3>
            <p className="font-bold opacity-60 text-lg">Candidates will appear here once they apply.</p>
          </div>
        </div>
      )}
    </div>
  );
}
