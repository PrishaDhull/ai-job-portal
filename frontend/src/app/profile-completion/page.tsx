'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import { User, Mail, Link2, GitBranch, Phone, MapPin, Briefcase, GraduationCap, Wrench, Rocket, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProfileCompletion() {
  const router = useRouter();
  const [userType, setUserType] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState('');

  // Form states
  const [formData, setFormData] = useState({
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
    job_title: '',
    company: '',
    resume_url: '',
  });

  useEffect(() => {
    const role = localStorage.getItem('role');
    setUserType(role);

    const fetchProfile = async () => {
      try {
        const endpoint = role === 'recruiter' ? '/recruiter/profile' : '/candidate/profile';
        const res = await api.get(endpoint);
        if (res.data) {
          console.log(`Fetched ${role} profile:`, res.data);
          setFormData(prev => ({
            ...prev,
            ...res.data
          }));
        }
      } catch (err) {
        console.error(`Error fetching ${role} profile:`, err);
      } finally {
        setPageLoading(false);
      }
    };

    if (role) {
      fetchProfile();
    } else {
      setPageLoading(false);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    const endpoint = userType === 'recruiter' ? '/recruiter/profile' : '/candidate/profile';
    
    try {
      await api.post(endpoint, formData);
      router.push(userType === 'recruiter' ? '/recruiter' : '/dashboard');
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Failed to complete profile. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!userType || pageLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center space-y-4">
          <Loader2 className="animate-spin text-blue-600 mx-auto" size={48} />
          <p className="text-slate-500 font-bold uppercase tracking-widest text-sm">Loading Your Data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 md:p-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-100 overflow-hidden"
      >
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-10 text-white text-center">
          <h1 className="text-4xl font-black mb-4">Complete Your Profile</h1>
          <p className="text-blue-50 text-lg opacity-80 uppercase tracking-widest font-bold">
            Welcome to the AI Portal as a <span className="underline">{userType}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-10 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Common Fields */}
            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                <User className="mr-2" size={16} /> Full Name
              </label>
              <input name="name" value={formData.name || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="Your full name" />
            </div>

            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                <Mail className="mr-2" size={16} /> Professional Email
              </label>
              <input name="email" value={formData.email || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="your@email.com" />
            </div>

            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                <Link2 className="mr-2" size={16} /> LinkedIn URL
              </label>
              <input name="linkedin" value={formData.linkedin || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="linkedin.com/in/you" />
            </div>

            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                <GitBranch className="mr-2" size={16} /> GitHub Profile
              </label>
              <input name="github" value={formData.github || ''} onChange={handleChange} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="github.com/you" />
            </div>

            <div className="space-y-4">
              <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                <Phone className="mr-2" size={16} /> Phone Number
              </label>
              <input name="phone" value={formData.phone || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="+1 (555) 000-0000" />
            </div>

            <div className="space-y-4 md:col-span-1">
              <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                <GraduationCap className="mr-2" size={16} /> Highest Education
              </label>
              <input name="education" value={formData.education || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="e.g. MS in Data Science" />
            </div>

            {/* Recruiter-only Fields */}
            {userType === 'recruiter' && (
              <>
                <div className="space-y-4">
                  <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                    <Briefcase className="mr-2" size={16} /> Current Company
                  </label>
                  <input name="company" value={formData.company || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="TechCorp Inc." />
                </div>
                <div className="space-y-4">
                  <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                    <Rocket className="mr-2" size={16} /> Job Title
                  </label>
                  <input name="job_title" value={formData.job_title || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="Senior Recruiter" />
                </div>
              </>
            )}

            {/* Candidate-only Fields */}
            {userType === 'candidate' && (
              <>
                <div className="space-y-4">
                  <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                    <MapPin className="mr-2" size={16} /> Full Address
                  </label>
                  <input name="address" value={formData.address || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold" placeholder="Street, City, Country" />
                </div>
                <div className="space-y-4 md:col-span-2">
                  <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                    <Wrench className="mr-2" size={16} /> Top Skills (Comma Separated)
                  </label>
                  <textarea name="skills" value={formData.skills || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold min-h-[100px]" placeholder="React, Next.js, FastAPI, Python..." />
                </div>
                <div className="space-y-4 md:col-span-2">
                  <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                    🚀 Key Projects
                  </label>
                  <textarea name="projects" value={formData.projects || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold min-h-[100px]" placeholder="Deeply explain your best work..." />
                </div>
              </>
            )}

            <div className="space-y-4 md:col-span-2">
              <label className="flex items-center text-sm font-black text-slate-500 uppercase tracking-wider">
                💡 Summary of Experience
              </label>
              <textarea name="experience" value={formData.experience || ''} onChange={handleChange} required className="w-full px-6 py-4 rounded-2xl bg-slate-50 border-2 border-transparent focus:border-blue-500 transition-all font-bold min-h-[150px]" placeholder="A brief description of your professional journey..." />
            </div>
          </div>

          {error && <div className="p-4 bg-red-50 text-red-600 rounded-2xl border border-red-100 font-bold">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-5 rounded-2xl text-xl transition-all shadow-2xl active:scale-[0.98] flex items-center justify-center space-x-3"
          >
            {loading ? <Loader2 className="animate-spin" size={24} /> : (
              <>
                <Rocket size={24} />
                <span>Activate Profile</span>
              </>
            )}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
