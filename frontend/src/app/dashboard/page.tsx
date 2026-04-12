'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { 
  Briefcase, 
  FileUp, 
  BarChart3, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  LayoutDashboard,
  CheckCircle2,
  Phone,
  Mail,
  User,
  Loader2,
  Wrench
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CandidateDashboard() {
  const [profile, setProfile] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [jobs, setJobs] = useState<any[]>([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      // Fetch both, but don't let a missing profile break the whole page
      const [profileRes, jobsRes] = await Promise.allSettled([
        api.get('/candidate/profile'),
        api.get('/jobs')
      ]);

      if (profileRes.status === 'fulfilled') {
        setProfile(profileRes.value.data);
      }
      
      if (jobsRes.status === 'fulfilled') {
        setJobs(jobsRes.value.data);
      }
    } catch (err) {
      console.error('Failed to fetch dashboard data', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  const stats = [
    { label: 'Profile Active', value: profile ? '100%' : '0%', icon: User, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Available Roles', value: jobs.length, icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'ATS Ready', value: profile?.resume_url ? 'YES' : 'NO', icon: Sparkles, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  return (
    <div className="space-y-12">
      {!profile?.resume_url && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-600 rounded-[2.5rem] p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl shadow-blue-200"
        >
          <div className="flex items-center space-x-6">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
              <Sparkles size={32} className="text-white animate-pulse" />
            </div>
            <div className="space-y-1">
              <h3 className="text-2xl font-black tracking-tight">Unlock AI Job Matching</h3>
              <p className="text-blue-100 font-bold">Upload your resume to let our AI find the perfect roles for you.</p>
            </div>
          </div>
          <Link 
            href="/dashboard/upload"
            className="px-10 py-4 bg-white text-blue-600 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-blue-50 transition-all shadow-lg active:scale-95"
          >
            Upload Now
          </Link>
        </motion.div>
      )}

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Welcome, {profile?.name || 'Candidate'}!</h1>
          <p className="text-slate-500 text-xl font-medium">Your AI-powered career hub is active and scanning.</p>
        </div>
        <div className="flex items-center space-x-3 text-emerald-500 font-extrabold uppercase tracking-widest bg-emerald-50 px-5 py-2 rounded-full border border-emerald-100 animate-pulse">
           <TrendingUp size={18} />
           <span>Live Scanning</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-slate-100 flex items-center justify-between group hover:border-blue-200 transition-all"
          >
            <div className="space-y-1">
               <p className="text-xs font-black text-slate-400 uppercase tracking-widest">{stat.label}</p>
               <p className={`text-4xl font-black ${stat.color}`}>{stat.value}</p>
            </div>
            <div className={`w-16 h-16 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
               <stat.icon size={28} />
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Quick Actions */}
        <div className="bg-slate-900 rounded-[3rem] p-10 text-white space-y-10 shadow-2xl relative overflow-hidden">
           <div className="relative z-10 space-y-10">
             <div className="space-y-4">
                <h3 className="text-3xl font-black tracking-tight">Quick Actions</h3>
                <p className="text-slate-400 text-lg font-bold">Manage your profile and applications instantly.</p>
             </div>
             
             <div className="space-y-4">
               {[
                 { label: 'Update Resume', href: '/dashboard/upload', icon: FileUp, color: 'bg-blue-600' },
                 { label: 'Check Match Score', href: '/dashboard/ats', icon: BarChart3, color: 'bg-indigo-600' },
                 { label: 'Browse Jobs', href: '/dashboard/jobs', icon: Briefcase, color: 'bg-emerald-600' },
               ].map((action) => (
                 <Link 
                   key={action.label} 
                   href={action.href}
                   className="flex items-center justify-between p-6 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all group"
                 >
                   <div className="flex items-center space-x-4">
                     <div className={`w-12 h-12 ${action.color} rounded-xl flex items-center justify-center text-white`}>
                        <action.icon size={20} />
                     </div>
                     <span className="text-xl font-bold">{action.label}</span>
                   </div>
                   <ArrowRight size={20} className="text-white/40 group-hover:translate-x-2 transition-transform" />
                 </Link>
               ))}
             </div>
           </div>
           <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px]" />
        </div>

        {/* Profile Card */}
        <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm space-y-10">
           <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">Active Profile</h3>
              <Link href="/dashboard/profile" className="text-blue-600 font-black text-sm uppercase tracking-widest hover:underline">Edit Profile</Link>
           </div>
           
           <div className="space-y-8">
              <div className="flex items-center space-x-6">
                 <div className="w-20 h-20 bg-slate-100 rounded-[2.5rem] flex items-center justify-center text-slate-400 text-3xl font-black uppercase shadow-inner">
                    {profile?.name?.[0] || 'U'}
                 </div>
                 <div className="space-y-1">
                    <p className="text-2xl font-black text-slate-900 uppercase">{profile?.name || 'Incomplete Profile'}</p>
                    <p className="text-slate-400 font-bold flex items-center space-x-2">
                       <Mail size={16} />
                       <span>{profile?.email || 'No email set'}</span>
                    </p>
                 </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col space-y-2">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center">
                       <Wrench size={12} className="mr-2" /> Top Skills
                    </span>
                    <p className="text-slate-800 font-bold line-clamp-2 leading-relaxed">{profile?.skills || 'No skills added'}</p>
                 </div>
                 <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col space-y-2">
                    <span className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 flex items-center">
                       <Phone size={12} className="mr-2" /> Match Status
                    </span>
                    <div className="flex items-center space-x-2 text-emerald-600 font-black">
                       <CheckCircle2 size={16} />
                       <span>Ready to apply</span>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
