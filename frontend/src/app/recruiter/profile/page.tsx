'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { 
  Building2, 
  MapPin, 
  Mail, 
  User, 
  FileText, 
  Save, 
  Loader2, 
  CheckCircle2,
  AlertCircle,
  PenSquare,
  Phone,
  Link2,
  GitBranch,
  GraduationCap,
  Briefcase
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RecruiterProfilePage() {
  const [form, setForm] = useState({
    recruiter_name: "",
    company_name: "",
    company_description: "",
    email: "",
    phone: "",
    location: "",
    linkedin: "",
    github: "",
    job_title: "",
    education: "",
    resume_url: ""
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const router = useRouter();

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const response = await api.get('/recruiter/profile');
      const data = response.data;
      setForm({
        recruiter_name: data.recruiter_name || "",
        company_name: data.company_name || "",
        company_description: data.company_description || "",
        email: data.email || "",
        phone: data.phone || "",
        location: data.location || "",
        linkedin: data.linkedin || "",
        github: data.github || "",
        job_title: data.job_title || "",
        education: data.education || "",
        resume_url: data.resume_url || ""
      });
    } catch (err) {
      console.error('Failed to fetch profile', err);
      setError('Could not load profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    setError('');

    try {
      await api.put('/recruiter/profile', form);
      setMessage('Profile updated successfully!');
      setTimeout(() => {
        router.push('/recruiter');
      }, 1500);
    } catch (err) {
      console.error('Failed to save profile', err);
      setError('Failed to save profile. Please check your data.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto p-10 space-y-8 animate-pulse text-center">
        <Loader2 className="mx-auto animate-spin text-blue-600" size={48} />
        <p className="font-bold text-slate-400">Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-12 pb-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 leading-tight tracking-tight uppercase">Professional Profile</h1>
          <p className="text-slate-500 mt-2 text-xl font-medium opacity-80 font-bold">Complete your identity as a hiring manager.</p>
        </div>
      </div>

      <motion.form 
        onSubmit={handleSave}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-12 rounded-[3.5rem] border border-slate-100 shadow-sm space-y-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Row 1 */}
          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <User size={14} className="text-blue-500" />
              <span>Full Name</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.recruiter_name}
              onChange={(e) => setForm({ ...form, recruiter_name: e.target.value })}
              required
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <Mail size={14} className="text-blue-500" />
              <span>Email (Read-only)</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-100 rounded-2xl border border-slate-200 text-slate-500 font-bold cursor-not-allowed"
              value={form.email}
              readOnly
            />
          </div>

          {/* Row 2 */}
          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <Building2 size={14} className="text-blue-500" />
              <span>Company Name</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.company_name}
              onChange={(e) => setForm({ ...form, company_name: e.target.value })}
              required
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <PenSquare size={14} className="text-blue-500" />
              <span>Job Title</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.job_title}
              onChange={(e) => setForm({ ...form, job_title: e.target.value })}
            />
          </div>

          {/* Row 3 */}
          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <MapPin size={14} className="text-blue-500" />
              <span>Location</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <Phone size={14} className="text-blue-500" />
              <span>Phone</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </div>

          {/* Socials */}
          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <Link2 size={14} className="text-blue-500" />
              <span>LinkedIn</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.linkedin}
              onChange={(e) => setForm({ ...form, linkedin: e.target.value })}
            />
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <GitBranch size={14} className="text-blue-500" />
              <span>GitHub</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.github}
              onChange={(e) => setForm({ ...form, github: e.target.value })}
            />
          </div>

          {/* Education & Description */}
          <div className="space-y-4 md:col-span-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <GraduationCap size={14} className="text-blue-500" />
              <span>Education</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.education}
              onChange={(e) => setForm({ ...form, education: e.target.value })}
            />
          </div>

          <div className="space-y-4 md:col-span-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <FileText size={14} className="text-blue-500" />
              <span>Company Description</span>
            </label>
            <textarea 
              className="w-full px-8 py-6 bg-slate-50 rounded-[2rem] border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all min-h-[160px]"
              value={form.company_description}
              onChange={(e) => setForm({ ...form, company_description: e.target.value })}
            />
          </div>

          <div className="space-y-4 md:col-span-2">
            <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center space-x-2">
              <Briefcase size={14} className="text-blue-500" />
              <span>Company Portfolio/Website (Resume URL)</span>
            </label>
            <input 
              className="w-full px-6 py-4 bg-slate-50 rounded-2xl border border-slate-100 focus:outline-none focus:ring-4 focus:ring-blue-100 focus:border-blue-500 font-bold transition-all"
              value={form.resume_url}
              onChange={(e) => setForm({ ...form, resume_url: e.target.value })}
            />
          </div>
        </div>

        <div className="pt-6 border-t border-slate-50 flex items-center justify-between gap-6">
          <div className="flex-1">
            <AnimatePresence>
              {message && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center space-x-3 text-emerald-600 font-black uppercase text-xs tracking-widest"
                >
                  <CheckCircle2 size={16} />
                  <span>{message}</span>
                </motion.div>
              )}
              {error && (
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center space-x-3 text-red-600 font-black uppercase text-xs tracking-widest"
                >
                  <AlertCircle size={16} />
                  <span>{error}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <button
            type="submit"
            disabled={saving}
            className="px-12 py-5 bg-blue-600 text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl shadow-blue-200 hover:bg-blue-700 transition-all active:scale-95 disabled:opacity-50 flex items-center space-x-4"
          >
            {saving ? (
              <Loader2 size={18} className="animate-spin" />
            ) : (
              <Save size={18} />
            )}
            <span>Save Profile</span>
          </button>
        </div>
      </motion.form>
    </div>
  );
}
