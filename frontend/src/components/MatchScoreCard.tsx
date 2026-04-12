'use client';

import { Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface MatchScoreCardProps {
  score: number;
}

export default function MatchScoreCard({ score }: MatchScoreCardProps) {
  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden border border-slate-800">
      <div className="relative z-10">
        <div className="flex items-center space-x-4 mb-4">
          <div className="px-5 py-1.5 bg-blue-600/30 rounded-full border border-blue-500/50 flex items-center space-x-2">
            <Sparkles size={16} className="text-blue-400" />
            <span className="text-xs font-black uppercase tracking-widest text-blue-300">AI Deep Scan</span>
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <h2 className="text-4xl font-black mb-3">Overall Score</h2>
            <p className="text-slate-400 font-bold text-lg leading-relaxed">Your resume has a strong alignment with this role. Check the breakdown below to improve further.</p>
          </div>
          <div className="flex items-center justify-center w-40 h-40 rounded-full border-8 border-slate-700 relative shadow-inner">
            <div className="absolute inset-0 bg-blue-600 opacity-10 rounded-full animate-pulse blur-2xl"></div>
            <span className="text-6xl font-black relative z-10 -ml-1 text-white">{score}%</span>
            <svg className="absolute -inset-2 w-44 h-44 rotate-[-90deg]">
              <circle
                cx="88"
                cy="88"
                r="80"
                fill="transparent"
                stroke="rgba(37, 99, 235, 0.3)"
                strokeWidth="8"
              />
              <motion.circle
                cx="88"
                cy="88"
                r="80"
                fill="transparent"
                stroke="#3b82f6"
                strokeWidth="8"
                strokeDasharray={502.4}
                initial={{ strokeDashoffset: 502.4 }}
                animate={{ strokeDashoffset: 502.4 - (502.4 * score) / 100 }}
                transition={{ duration: 1.5, ease: "easeInOut" }}
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}
