'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { Briefcase, MapPin, DollarSign, PenSquare, ArrowLeft, Loader2, Sparkles, Building2, Rocket } from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CreateJobPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState('');
  
  useEffect(() => {
    checkProfile();
  }, []);

  const checkProfile = async () => {
    try {
      const response = await api.get('/recruiter/profile');
      if (!response.data.recruiter_name || !response.data.company_name) {
        router.push('/recruiter/profile');
      }
    } catch (err) {
      console.error('Failed to check profile', err);
    } finally {
      setLoading(false);
    }
  };
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    location: '',
    min_experience: 1,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const value = e.target.type === 'number' ? parseInt(e.target.value) : e.target.value;
    setFormData({ ...formData, [e.target.name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError('');

    try {
      await api.post('/jobs', formData);
      router.push('/recruiter');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to create job. Please complete your profile first.');
    } finally {
      setCreating(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
        <Loader2 className="animate-spin text-blue-600" size={48} />
        <p className="font-bold text-slate-400">Verifying profile completion...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-10">
      <div className="bg-white rounded-[3rem] shadow-2xl border border-slate-100 overflow-hidden">
        <div className="p-12 border-b border-slate-100 bg-slate-50/50 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-extrabold text-slate-900 tracking-tighter uppercase">Create Job Opening</h1>
            <p className="text-slate-500 font-bold text-lg opacity-80 uppercase tracking-tight">Define the role and let AI find the perfect match.</p>
          </div>
          <div className="w-16 h-16 bg-blue-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-xl shadow-blue-200">
            <PenSquare size={28} />
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-12 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-400 uppercase tracking-widest">
                <Briefcase size={16} className="mr-2 text-blue-500" /> Job Title
              </label>
              <input 
                name="title" 
                onChange={handleChange} 
                required 
                className="w-full px-8 py-5 rounded-2xl bg-white border-2 border-slate-100 focus:border-blue-500 transition-all font-bold text-xl text-slate-800" 
                placeholder="e.g. Senior Frontend Engineer" 
              />
            </div>

            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-400 uppercase tracking-widest">
                <MapPin size={16} className="mr-2 text-red-500" /> Location
              </label>
              <input 
                name="location" 
                onChange={handleChange} 
                required 
                className="w-full px-8 py-5 rounded-2xl bg-white border-2 border-slate-100 focus:border-blue-500 transition-all font-bold text-xl text-slate-800" 
                placeholder="e.g. Remote, San Francisco" 
              />
            </div>

            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-400 uppercase tracking-widest">
                <Sparkles size={16} className="mr-2 text-amber-500" /> Minimum Experience (Years)
              </label>
              <input 
                type="number" 
                name="min_experience" 
                onChange={handleChange} 
                required 
                className="w-full px-8 py-5 rounded-2xl bg-white border-2 border-slate-100 focus:border-blue-500 transition-all font-bold text-xl text-slate-800" 
                min="0"
              />
            </div>

            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-400 uppercase tracking-widest">
                <Building2 size={16} className="mr-2 text-purple-500" /> Department Type
              </label>
              <div className="flex space-x-3">
                {['Engineering', 'Design', 'Product'].map((dept) => (
                  <button key={dept} type="button" className="px-5 py-3 rounded-xl bg-slate-100 text-slate-600 font-bold text-sm hover:bg-blue-600 hover:text-white transition-all">
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4 md:col-span-2">
              <label className="flex items-center text-sm font-black text-slate-400 uppercase tracking-widest">
                📋 Detailed Job Description
              </label>
              <textarea 
                name="description" 
                onChange={handleChange} 
                required 
                className="w-full px-8 py-6 rounded-[2rem] bg-white border-2 border-slate-100 focus:border-blue-500 transition-all font-bold text-lg text-slate-800 min-h-[250px] leading-relaxed" 
                placeholder="Describe the role, responsibilities, and key requirements for the AI to analyze..." 
              />
            </div>
          </div>

          {error && (
            <div className="p-6 bg-red-50 text-red-700 rounded-3xl border border-red-100 font-bold flex items-center space-x-3 shadow-lg shadow-red-100/50">
              <div className="w-2 h-2 bg-red-500 rounded-full animate-ping" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={creating}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-6 rounded-[2rem] text-2xl transition-all shadow-2xl active:scale-[0.98] flex items-center justify-center space-x-4 border-b-8 border-slate-950"
          >
            {creating ? <Loader2 className="animate-spin" size={28} /> : (
              <>
                <Rocket size={28} className="text-blue-400" />
                <span>Publish Job Opening</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
