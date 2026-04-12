'use client';

import React, { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import api from '@/lib/api';
import { 
  FileUp, 
  Loader2, 
  CheckCircle2, 
  ShieldCheck, 
  ChevronRight,
  AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

export default function ResumeUploadPage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [parsedData, setParsedData] = useState<any>(null);
  const [error, setError] = useState('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFile(acceptedFiles[0]);
    setSuccess(false);
    setParsedData(null);
    setError('');
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: { 'application/pdf': ['.pdf'] },
    maxFiles: 1
  });

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    setError('');
    
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const response = await api.post('/candidate/upload-resume', formData);
      setSuccess(true);
      setParsedData(response.data.parsed_data);
    } catch (err: any) {
      setError(err.response?.data?.detail || 'Upload failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="flex items-center space-x-6 bg-blue-600 p-10 rounded-[3rem] text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-2">Resume Hub</h1>
          <p className="text-blue-100 text-lg opacity-80 font-bold uppercase tracking-widest font-mono">Upload to Activate AI Matching</p>
        </div>
        <div className="absolute -right-10 -bottom-10 bg-white opacity-10 w-64 h-64 rounded-full blur-3xl"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <div
            {...getRootProps()}
            className={`p-16 border-4 border-dashed rounded-[3rem] text-center cursor-pointer transition-all h-[400px] flex flex-col items-center justify-center space-y-6 ${
              isDragActive ? 'border-blue-500 bg-blue-50 scale-105' : 'border-slate-200 bg-white hover:border-blue-400 hover:bg-slate-50'
            }`}
          >
            <input {...getInputProps()} />
            <div className={`p-8 bg-blue-50 rounded-[2rem] text-blue-600 transition-transform ${isDragActive ? 'scale-110 rotate-12' : ''}`}>
               <FileUp size={48} strokeWidth={2.5} />
            </div>
            <div>
              <p className="text-2xl font-black text-slate-800 tracking-tighter">
                {file ? file.name : "Drop Resume (PDF)"}
              </p>
              <p className="text-slate-400 font-bold mt-2">Maximum file size: 5MB</p>
            </div>
          </div>

          <button
            onClick={handleUpload}
            disabled={!file || loading}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-black py-6 rounded-[2rem] text-2xl transition-all shadow-2xl disabled:opacity-50 active:scale-95 flex items-center justify-center space-x-4 border-b-8 border-slate-950"
          >
            {loading ? <Loader2 className="animate-spin" size={28} /> : (
              <>
                <ShieldCheck size={28} className="text-blue-400" />
                <span>Upload & Parse</span>
              </>
            )}
          </button>
          
          {error && (
            <div className="p-5 bg-red-50 text-red-700 rounded-2xl border border-red-100 font-bold flex items-center space-x-3">
              <AlertCircle size={20} />
              <span>{error}</span>
            </div>
          )}
        </div>

        <AnimatePresence>
          {success && parsedData && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col space-y-8 relative overflow-hidden h-fit"
            >
              <div className="flex items-center space-x-4 pb-6 border-b border-slate-50">
                 <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center shadow-lg shadow-emerald-100">
                    <CheckCircle2 size={24} />
                 </div>
                 <h2 className="text-2xl font-black text-slate-800">Parsing Successful!</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">Extracted Email</label>
                  <p className="text-lg font-bold text-slate-800">{parsedData.email || 'Not detected'}</p>
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">Phone Found</label>
                  <p className="text-lg font-bold text-slate-800">{parsedData.phone || 'Not detected'}</p>
                </div>
                <div>
                  <label className="text-xs font-black text-slate-400 uppercase tracking-widest mb-1 block">Detected Skills</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {parsedData.skills && parsedData.skills.length > 0 ? (
                      parsedData.skills.slice(0, 8).map((skill: string) => (
                        <span key={skill} className="px-3 py-1 bg-slate-100 rounded-lg text-sm font-bold text-slate-600 uppercase tracking-wide">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-slate-400 font-bold">No skills detected</span>
                    )}
                  </div>
                </div>
              </div>

              <Link
                href="/dashboard/profile"
                className="w-full flex items-center justify-center space-x-2 py-5 mt-4 bg-blue-50 text-blue-600 rounded-2xl font-black hover:bg-blue-600 hover:text-white transition-all group shadow-sm border border-blue-100"
              >
                <span>Review & Finalize Profile</span>
                <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}