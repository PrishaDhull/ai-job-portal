'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  Briefcase, 
  Sparkles, 
  Search,
  ArrowRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import Link from 'next/link';

interface Application {
  id: number;
  job_title: string;
  match_score: number;
  status: string;
}

export default function ApplicationsPage() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await api.get('/applications/me');
      setApplications(response.data);
    } catch (err) {
      console.error('Failed to fetch applications', err);
    } finally {
      setLoading(false);
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'accepted': return 'Accepted ✅';
      case 'rejected': return 'Rejected ❌';
      default: return 'Under Review';
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case 'accepted': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'rejected': return 'bg-red-50 text-red-700 border-red-100';
      default: return 'bg-blue-50 text-blue-700 border-blue-100';
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col space-y-6 pt-10">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 w-full bg-slate-100 animate-pulse rounded-[2.5rem]" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 leading-tight tracking-tight">Your Applications</h1>
          <p className="text-slate-500 mt-2 text-xl font-medium">Track the real-time status of your job submissions.</p>
        </div>
        <div className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-200">
          Total: {applications.length}
        </div>
      </div>

      {applications.length > 0 ? (
        <div className="grid grid-cols-1 gap-6">
          {applications.map((app, index) => (
            <motion.div
              key={app.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="group bg-white p-6 md:p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-blue-500/5 transition-all flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="flex items-center space-x-6">
                <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:scale-105">
                  <Briefcase size={24} />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-blue-600 transition-colors uppercase tracking-tight">
                    {app.job_title}
                  </h3>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center space-x-1.5 text-slate-400 font-bold text-sm">
                      <Sparkles size={14} className="text-blue-500" />
                      <span>Match Quality: <span className="text-slate-800">{app.match_score}%</span></span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex items-center space-x-6">
                <div className={`px-6 py-3 rounded-2xl border font-black text-sm uppercase tracking-widest ${getStatusStyle(app.status)}`}>
                  {getStatusLabel(app.status)}
                </div>
                <Link 
                  href="/dashboard/jobs" 
                  className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-slate-400 hover:bg-slate-900 hover:text-white transition-all"
                >
                  <ArrowRight size={20} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-32 bg-white rounded-[4rem] border-2 border-dashed border-slate-200 text-slate-400 space-y-8">
          <div className="w-24 h-24 bg-slate-50 rounded-[2rem] flex items-center justify-center text-slate-200">
            <Search size={48} />
          </div>
          <div className="text-center">
            <h3 className="text-3xl font-black text-slate-800 uppercase tracking-tighter mb-2">No applications found</h3>
            <p className="font-bold opacity-60 text-lg">Your applied jobs will appear here.</p>
            <Link 
              href="/dashboard/jobs"
              className="mt-8 inline-block px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95"
            >
              Browse Jobs
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
