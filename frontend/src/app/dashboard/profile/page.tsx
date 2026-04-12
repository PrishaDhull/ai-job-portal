'use client';

import { useState, useEffect } from 'react';
import api from '@/lib/api';
import { 
  User, 
  Mail, 
  Link2, 
  GitBranch, 
  Phone, 
  MapPin, 
  Briefcase, 
  GraduationCap, 
  Wrench, 
  Rocket, 
  Loader2,
  Save,
  CheckCircle2,
  LogOut,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function CandidateProfilePage() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState<any>(null); // Initialized to null to avoid overriding with empty values before fetch

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await api.get('/candidate/profile');
      console.log('Fetched Profile Data:', response.data);
      setFormData(response.data);
    } catch (err: any) {
      if (err.response?.status === 404) {
        console.log('Profile not found, initializing fresh form.');
        setFormData({
          name: '',
          email: '',
          linkedin: '',
          github: '',
          experience: '',
          education: '',
          phone: '',
          address: '',
          skills: '',
          projects: '',
          certifications: '',
          resume_url: '',
        });
      } else {
        setError('Failed to load profile. Please try again.');
        console.error('Profile fetch error:', err);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (formData) {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData) return;
    
    setSaving(true);
    setSuccess(false);
    setError('');

    try {
      await api.put('/candidate/profile', formData);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  if (loading || !formData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] space-y-4">
        <Loader2 className="animate-spin text-blue-600" size={48} />
        <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Loading Profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Professional Profile</h1>
          <p className="text-slate-500 mt-2 text-xl font-medium">Keep your credentials up to date for the best AI matching.</p>
        </div>
        <button
          onClick={handleSubmit}
          disabled={saving}
          className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-black text-lg transition-all shadow-xl shadow-blue-200 flex items-center justify-center space-x-3 active:scale-95 disabled:opacity-50"
        >
          {saving ? <Loader2 className="animate-spin" size={24} /> : (
            <>
              <Save size={24} />
              <span>Save Changes</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence>
        {success && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-5 bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-3xl font-black flex items-center space-x-3 shadow-lg shadow-emerald-50/50"
          >
            <CheckCircle2 size={24} />
            <span>Profile successfully updated!</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Sections */}
        <div className="col-span-full bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                <User size={14} className="mr-2" /> Full Name
              </label>
              <input 
                name="name" 
                value={formData.name || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg" 
                placeholder="e.g. John Doe" 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                <Mail size={14} className="mr-2" /> Email Address
              </label>
              <input 
                name="email" 
                value={formData.email || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg" 
                placeholder="john@example.com" 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                <Link2 size={14} className="mr-2" /> LinkedIn URL
              </label>
              <input 
                name="linkedin" 
                value={formData.linkedin || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg" 
                placeholder="linkedin.com/in/username" 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                <GitBranch size={14} className="mr-2" /> GitHub URL
              </label>
              <input 
                name="github" 
                value={formData.github || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg" 
                placeholder="github.com/username" 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                <Phone size={14} className="mr-2" /> Phone Number
              </label>
              <input 
                name="phone" 
                value={formData.phone || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg" 
                placeholder="+1 (555) 000-0000" 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                <MapPin size={14} className="mr-2" /> Address
              </label>
              <input 
                name="address" 
                value={formData.address || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg" 
                placeholder="City, Country" 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center">
                <GraduationCap size={14} className="mr-2" /> Education
              </label>
              <input 
                name="education" 
                value={formData.education || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg" 
                placeholder="e.g. Master's in CS" 
              />
            </div>
          </div>
        </div>

        {/* Expertise Section */}
        <div className="col-span-full bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 space-y-10">
          <div className="flex items-center space-x-4 border-b border-slate-50 pb-6">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
              <Wrench size={24} />
            </div>
            <h3 className="text-2xl font-black text-slate-800">Expertise & Experience</h3>
          </div>
          
          <div className="space-y-8">
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Top Skills</label>
              <textarea 
                name="skills" 
                value={formData.skills || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-5 rounded-3xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg min-h-[120px]" 
                placeholder="React, TypeScript, Python, AWS..." 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Key Projects</label>
              <textarea 
                name="projects" 
                value={formData.projects || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-5 rounded-3xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg min-h-[150px]" 
                placeholder="Describe your major contributions..." 
              />
            </div>
            <div className="space-y-4">
              <label className="text-xs font-black text-slate-400 uppercase tracking-widest">Summary of Experience</label>
              <textarea 
                name="experience" 
                value={formData.experience || ''} 
                onChange={handleChange} 
                className="w-full px-7 py-5 rounded-3xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold text-lg min-h-[200px]" 
                placeholder="Your professional journey so far..." 
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
