'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  FileUp, 
  Briefcase, 
  BarChart3, 
  LayoutDashboard, 
  LogOut,
  Sparkles,
  User,
  ClipboardList,
  Building2,
  Users,
  PlusCircle
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [role, setRole] = useState<string | null>(null);

  useEffect(() => {
    setRole(localStorage.getItem('role'));
  }, []);

  const [isProfileComplete, setIsProfileComplete] = useState(true);

  useEffect(() => {
    if (role === 'recruiter') {
      api.get('/recruiter/profile').then(res => {
        if (!res.data.recruiter_name || !res.data.company_name) {
          setIsProfileComplete(false);
        }
      }).catch(() => {});
    }
  }, [role]);

  const handleNavigation = (href: string) => {
    if (href === '/recruiter/create' && !isProfileComplete) {
      alert("Complete your profile first to post jobs.");
      router.push('/recruiter/profile');
    } else {
      router.push(href);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('is_profile_complete');
    localStorage.removeItem('user_id');
    router.push('/login');
  };

  const candidateMenu = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard' },
    { icon: FileUp, label: 'Upload Resume', href: '/dashboard/upload' },
    { icon: Briefcase, label: 'Jobs', href: '/dashboard/jobs' },
    { icon: BarChart3, label: 'ATS Score', href: '/dashboard/ats' },
    { icon: ClipboardList, label: 'Applications', href: '/dashboard/applications' },
    { icon: User, label: 'Profile', href: '/dashboard/profile' },
  ];

  const recruiterMenu = [
    { icon: LayoutDashboard, label: 'Dashboard', href: '/recruiter' },
    { icon: User, label: 'Profile', href: '/recruiter/profile' },
    { icon: Briefcase, label: 'My Postings', href: '/recruiter' },
    { icon: PlusCircle, label: 'Post New Role', href: '/recruiter/create' },
  ];

  const menuItems = role === 'recruiter' ? recruiterMenu : candidateMenu;

  return (
    <div className="w-64 bg-white min-h-screen border-r border-slate-100 flex flex-col fixed left-0 top-0 overflow-y-auto shadow-2xl shadow-slate-200/50">
      <div className="p-10">
        <Link href={role === 'recruiter' ? '/recruiter' : '/dashboard'} className="flex items-center space-x-3 group">
          <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-blue-200 group-hover:scale-110 transition-transform duration-300">
            <Sparkles size={20} />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tighter">AI<span className="text-blue-600">Portal</span></span>
        </Link>
      </div>

      <nav className="flex-1 px-6 py-4 space-y-2">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <button
              key={`${item.href}-${item.label}`}
              onClick={() => handleNavigation(item.href)}
              className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all group relative ${
                isActive 
                ? 'bg-slate-900 text-white shadow-xl shadow-slate-200 font-bold' 
                : 'text-slate-500 hover:bg-blue-50 hover:text-blue-600 font-bold'
              }`}
            >
              <div className="flex items-center space-x-4">
                <item.icon size={22} className={isActive ? 'text-blue-400' : 'text-slate-400 group-hover:text-blue-600 transition-colors'} />
                <span className="tracking-tight">{item.label}</span>
              </div>
              {isActive && (
                <motion.div layoutId="sidebar-active" className="text-blue-400">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                </motion.div>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-6 border-t border-slate-50 mt-auto">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-3 w-full px-5 py-4 rounded-2xl text-slate-400 hover:bg-red-50 hover:text-red-600 transition-all font-black uppercase text-xs tracking-widest border border-transparent hover:border-red-100"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );
}
