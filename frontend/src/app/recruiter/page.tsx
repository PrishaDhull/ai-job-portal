'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { useRouter } from 'next/navigation';
import { 
  Building2, 
  Users, 
  MapPin, 
  PenSquare, 
  PlusCircle, 
  Loader2, 
  ArrowRight,
  TrendingUp,
  Sparkles,
  Rocket
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

interface Job {
  id: number;
  title: string;
  description: string;
  location: string;
  recruiter_id: number;
}
export default function RecruiterDashboard() {
  const router = useRouter();
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [recruiterId, setRecruiterId] = useState<number | null>(null);
  const [isProfileComplete, setIsProfileComplete] = useState(true);

  useEffect(() => {
    const id = localStorage.getItem('user_id');
    if (id) {
      setRecruiterId(parseInt(id));
      checkProfileStatus();
    }
  }, []);

  useEffect(() => {
    if (recruiterId) {
      fetchMyJobs();
    }
  }, [recruiterId]);

  const checkProfileStatus = async () => {
    try {
      const response = await api.get('/recruiter/profile');
      if (!response.data.recruiter_name || !response.data.company_name) {
        setIsProfileComplete(false);
      }
    } catch (err) {
      console.error('Failed to check profile status', err);
    }
  };

  const fetchMyJobs = async () => {
    try {
      const response = await api.get('/jobs');
      // Filter jobs by recruiter_id manually for now
      const myJobs = response.data.filter((j: any) => j.recruiter_id === recruiterId);
      setJobs(myJobs);
    } catch (err: any) {
      setError('Failed to fetch your jobs.');
    } finally {
      setLoading(false);
    }
  };

  const handlePostJob = () => {
    if (!isProfileComplete) {
      alert("Complete your profile first (Name & Company) to post a job.");
      router.push('/recruiter/profile');
    } else {
      router.push('/recruiter/create');
    }
  };

  return (
    <div className="space-y-12">
      {!isProfileComplete && (
        <div className="bg-amber-500 text-white p-6 rounded-[2rem] text-center font-bold flex items-center justify-center space-x-4 shadow-xl shadow-amber-100">
          <Sparkles className="animate-pulse" />
          <span className="text-lg">Complete your profile before posting jobs!</span>
          <Link href="/recruiter/profile" className="px-6 py-2 bg-white text-amber-600 rounded-xl hover:bg-amber-50 transition-colors">Go to Profile →</Link>
        </div>
      )}

      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 leading-tight tracking-tight uppercase">Recruiter Dashboard</h1>
          <p className="text-slate-500 mt-2 text-xl font-medium opacity-80 font-bold uppercase tracking-tight">Manage your postings and track AI match scores.</p>
        </div>
        <div className="flex items-center space-x-4">
          <button 
            onClick={handlePostJob}
            className="flex items-center space-x-3 bg-slate-900 hover:bg-slate-800 text-white px-10 py-5 rounded-2xl font-black transition-all shadow-2xl active:scale-95 border-b-4 border-slate-950"
          >
            <PlusCircle size={22} />
            <span className="uppercase tracking-widest text-sm">Post New Role</span>
          </button>
          <div className="p-5 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center space-x-4 px-10">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Roles</span>
            <span className="text-3xl font-black text-blue-600">{jobs.length}</span>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col space-y-6">
           {[1, 2, 3].map(i => (
             <div key={i} className="h-44 w-full bg-white opacity-50 animate-pulse rounded-[3rem] border border-slate-100" />
           ))}
        </div>
      ) : jobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-8">
          {jobs.map((job, index) => (
            <motion.div
              key={job.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 hover:shadow-2xl hover:shadow-blue-500/5 hover:-translate-y-1 transition-all group"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center space-x-3">
                     <span className="px-4 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100">Engineering</span>
                     <span className="flex items-center text-xs font-black text-slate-400 uppercase tracking-widest space-x-1">
                       <MapPin size={12} />
                       <span>{job.location}</span>
                     </span>
                  </div>
                  <h2 className="text-3xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tighter">{job.title}</h2>
                  <p className="text-slate-500 line-clamp-2 font-bold text-lg leading-relaxed">{job.description}</p>
                </div>
                
                <div className="flex items-center space-x-6 min-w-[320px] justify-between md:justify-end">
                  <div className="space-y-1 text-right">
                     <div className="flex items-center space-x-2 text-emerald-500 font-extrabold uppercase tracking-widest text-xs">
                        <TrendingUp size={14} />
                        <span>AI Ranking Active</span>
                     </div>
                  </div>
                  <Link
                    href={`/recruiter/candidates/${job.id}`}
                    className="flex items-center justify-center space-x-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-5 rounded-2xl font-black transition-all shadow-xl shadow-blue-100 active:scale-95 group-hover:translate-x-1"
                  >
                    <Users size={20} />
                    <span>View Candidates</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-32 bg-white rounded-[4rem] border-2 border-dashed border-slate-200 text-slate-400 space-y-8">
           <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-200">
             <PlusCircle size={48} />
           </div>
           <div className="text-center">
              <h3 className="text-3xl font-black text-slate-800 uppercase tracking-tighter mb-2">No Active Posts found</h3>
              <p className="font-bold opacity-60 text-lg uppercase tracking-tight">Click the "Post New Role" button above to get started.</p>
           </div>
        </div>
      )}
    </div>
  );
}
