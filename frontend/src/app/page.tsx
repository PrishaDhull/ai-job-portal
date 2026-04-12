'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Rocket, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  LayoutDashboard,
  Users
} from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-xl shadow-blue-200">
            <Sparkles size={22} />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tight">AI Portal</span>
        </div>
        <div className="flex items-center space-x-6">
          <Link href="/login" className="font-black text-slate-600 hover:text-blue-600 transition-colors uppercase tracking-widest text-xs">Sign In</Link>
          <Link href="/signup" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-black transition-all shadow-xl shadow-blue-200 active:scale-95 text-xs uppercase tracking-widest">Get Started</Link>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-10"
        >
          <div className="inline-flex items-center space-x-3 px-6 py-2 bg-blue-50 text-blue-600 rounded-full border border-blue-100 mb-6 group cursor-default">
            <Zap size={16} fill="currentColor" className="animate-pulse" />
            <span className="text-xs font-black uppercase tracking-[0.2em]">Next-Gen ATS is Here</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-[0.95] tracking-tighter">
            Hire <span className="text-blue-600">Smarter.</span><br />
            Match <span className="text-slate-400">Better.</span>
          </h1>

          <p className="max-w-2xl mx-auto text-xl md:text-2xl text-slate-500 font-bold leading-relaxed opacity-80">
            The world's first AI-powered job portal that matches your skills to the perfect role instantly using deep semantic analysis.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-10">
            <Link 
              href="/signup" 
              className="w-full md:w-auto bg-slate-900 hover:bg-slate-800 text-white px-12 py-5 rounded-[2rem] font-black text-xl transition-all shadow-2xl flex items-center justify-center space-x-3 active:scale-95"
            >
              <span>Join as Candidate</span>
              <ChevronRight size={24} />
            </Link>
            <Link 
              href="/signup?type=recruiter" 
              className="w-full md:w-auto bg-white border-2 border-slate-200 hover:border-blue-400 text-slate-900 px-12 py-5 rounded-[2rem] font-black text-xl transition-all shadow-lg flex items-center justify-center space-x-3 active:scale-95"
            >
              <Users size={24} className="text-blue-600" />
              <span>For Recruiters</span>
            </Link>
          </div>
        </motion.div>

        <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-10">
          {[
            { icon: Rocket, title: 'Instant Matching', desc: 'Our AI analyzes resumes and job descriptions in milliseconds.' },
            { icon: ShieldCheck, title: 'Bias-Free Sourcing', desc: 'Focus on skills and experience with our objective scoring system.' },
            { icon: LayoutDashboard, title: 'Deep Insights', desc: 'Get detailed breakdowns of why a candidate is a good match.' }
          ].map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.1 }}
              className="bg-white p-12 rounded-[3.5rem] shadow-sm border border-slate-100 hover:shadow-2xl transition-all hover:border-blue-100 group"
            >
              <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-8 mx-auto group-hover:scale-110 transition-transform">
                <feature.icon size={32} />
              </div>
              <h3 className="text-2xl font-black text-slate-900 mb-4 tracking-tight uppercase leading-none">{feature.title}</h3>
              <p className="text-slate-500 font-bold leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </main>
      
      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-slate-400 font-bold text-sm tracking-widest uppercase">© 2026 AI Job Portal ATS. All rights reserved.</p>
        <div className="flex space-x-10 text-slate-400 font-black text-xs tracking-widest uppercase">
          <Link href="#" className="hover:text-blue-600 transition-colors">Privacy</Link>
          <Link href="#" className="hover:text-blue-600 transition-colors">Terms</Link>
          <Link href="#" className="hover:text-blue-600 transition-colors">Contact</Link>
        </div>
      </footer>
    </div>
  );
}
