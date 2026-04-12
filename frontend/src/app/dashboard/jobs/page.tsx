'use client';

import { useEffect, useState } from 'react';
import api from '@/lib/api';
import JobCard from '@/components/JobCard';
import { Briefcase, MapPin, DollarSign, CheckCircle2, Loader2, Sparkles, Search } from 'lucide-react';

interface Job {
  id: string;
  title: string;
  description: string;
  location: string;
  min_experience: number;
  company_name?: string;
  recruiter_name?: string;
  match_score?: number;
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [applyingId, setApplyingId] = useState<string | null>(null);
  const [appliedJobs, setAppliedJobs] = useState<number[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchJobs();
    fetchApplications();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await api.get('/jobs');
      setJobs(response.data);
    } catch (err) {
      console.error('Failed to fetch jobs', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchApplications = async () => {
    try {
      const res = await api.get("/applications/me");
      const jobIds = res.data.map((app: any) => Number(app.job_id));
      setAppliedJobs(jobIds);
    } catch (err) {
      console.error('Failed to fetch applications', err);
    }
  };

  const handleApply = async (jobId: string) => {
    setApplyingId(jobId);
    setError('');
    try {
      const response = await api.post(`/apply/${jobId}`);
      const { match_score } = response.data;
      
      setAppliedJobs((prev) => [...prev, Number(jobId)]);
      
      // Update the match_score for this job in the list
      setJobs(currentJobs => 
        currentJobs.map(j => j.id.toString() === jobId.toString() ? { ...j, match_score } : j)
      );
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to apply. Make sure you have completed your profile and uploaded a resume.');
    } finally {
      setApplyingId(null);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col space-y-6 pt-10">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-64 w-full bg-slate-200 animate-pulse rounded-[2.5rem]" />
        ))}
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-extrabold text-slate-900 leading-tight tracking-tight">Available Positions</h1>
        <p className="text-slate-500 mt-2 text-lg">Discover roles that match your skills assisted by our AI.</p>
      </div>

      {error && (
        <div className="p-5 bg-red-50 text-red-700 border border-red-100 rounded-3xl font-bold flex items-center space-x-3">
          <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
          <span>{error}</span>
        </div>
      )}

      {jobs.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {jobs.map((job, index) => (
            <JobCard
              key={job.id}
              job={job}
              isApplied={appliedJobs.includes(Number(job.id))}
              isApplying={applyingId === job.id}
              onApply={() => handleApply(job.id)}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center p-20 bg-white rounded-[3rem] border-2 border-dashed border-slate-200 text-slate-400 space-y-6">
          <div className="w-20 h-20 bg-slate-50 rounded-3xl flex items-center justify-center text-slate-200">
            <Search size={40} />
          </div>
          <h3 className="text-2xl font-black text-slate-800 uppercase tracking-tighter">No jobs available yet</h3>
          <p className="font-bold opacity-60">Check back later or refresh the page.</p>
        </div>
      )}
    </div>
  );
}