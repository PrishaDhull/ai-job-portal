'use client';

import { BrainCircuit, Wrench, Target } from 'lucide-react';
import { motion } from 'framer-motion';

interface ATSBreakdownCardProps {
  label: string;
  score: number;
  icon: any;
  color: {
    bg: string;
    text: string;
    gradient: string;
  };
}

export default function ATSBreakdownCard({ label, score, icon: Icon, color }: ATSBreakdownCardProps) {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex-1 min-w-[240px] hover:border-blue-200 transition-all">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-2xl ${color.bg} ${color.text}`}>
          <Icon size={24} />
        </div>
        <p className={`text-2xl font-black ${color.text}`}>{score}%</p>
      </div>
      <div>
        <p className="text-sm font-black text-slate-500 uppercase tracking-widest mb-3">{label}</p>
        <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden border border-slate-50">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${score}%` }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`h-full rounded-full ${color.gradient}`}
          />
        </div>
      </div>
    </div>
  );
}
