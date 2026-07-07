import React from 'react';
import { LayoutDashboard, Stethoscope, FolderHeart, BookOpenText, Droplet, Pill, Lock, Heart, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isLocked: boolean;
  onLockToggle: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, isLocked, onLockToggle }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: LayoutDashboard, desc: 'Patient clinical hub' },
    { id: 'doctors', label: 'Find Doctors', icon: Stethoscope, desc: 'Specialist booker & ratings' },
    { id: 'ehr', label: 'Health Portal (EHR)', icon: FolderHeart, desc: 'Vitals tracking & records' },
    { id: 'library', label: 'Bengali Academy', icon: BookOpenText, desc: 'Audio-visual education' },
    { id: 'blood', label: 'Blood Network', icon: Droplet, desc: 'Emergency donor match' },
    { id: 'drugs', label: 'Drug Directory', icon: Pill, desc: 'Generic dosage indexes' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-72 bg-white border-r border-slate-100/90 h-screen sticky top-0 shrink-0 select-none">
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-50">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-sky-600 flex items-center justify-center text-white shadow-md shadow-sky-600/10">
            <Heart className="w-5 h-5 fill-white/15" />
          </div>
          <div>
            <h1 className="text-base font-display font-bold text-slate-800 leading-tight">
              Clinical Care
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide uppercase">
              Premium Portal
            </p>
          </div>
        </div>
      </div>

      {/* Patient Miniature Enclave Profile */}
      <div className="p-5 mx-4 my-4 rounded-2xl bg-slate-50/60 border border-slate-100/40">
        <div className="flex items-center gap-3">
          <div className="relative w-10 h-10 rounded-full bg-sky-100 border border-sky-200/50 flex items-center justify-center text-sky-700 font-semibold text-sm">
            KM
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-semibold text-slate-700 truncate">Minhajul</h3>
            <p className="text-[10px] text-slate-400 truncate">MRN-2026-9843</p>
          </div>
        </div>
        <div className="mt-3.5 flex items-center justify-between">
          <span className="text-[10px] font-semibold text-slate-400 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            Active Enclave
          </span>
          <button 
            onClick={onLockToggle}
            className={`flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-md border transition-all cursor-pointer ${
              isLocked 
                ? 'bg-rose-50 text-rose-600 border-rose-100' 
                : 'bg-slate-100/70 text-slate-600 border-slate-200/50 hover:bg-slate-200/50'
            }`}
          >
            <Lock className="w-2.5 h-2.5" />
            <span>{isLocked ? 'Locked' : 'Lock'}</span>
          </button>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-3 space-y-1">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left transition-all relative group cursor-pointer ${
                isActive
                  ? 'bg-sky-50/60 text-sky-700 font-semibold'
                  : 'text-slate-500 hover:bg-slate-50/50 hover:text-slate-800'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-nav-indicator"
                  className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-sky-600"
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              
              <IconComponent className={`w-5 h-5 shrink-0 transition-colors ${
                isActive ? 'text-sky-600 stroke-[1.8]' : 'text-slate-400 group-hover:text-slate-600 stroke-[1.5]'
              }`} />
              
              <div className="flex-1 min-w-0">
                <span className="block text-xs font-medium truncate">{item.label}</span>
                <span className={`block text-[10px] leading-tight truncate ${isActive ? 'text-sky-500/80' : 'text-slate-400 font-normal group-hover:text-slate-500'}`}>
                  {item.desc}
                </span>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Footer Branding */}
      <div className="p-4 border-t border-slate-50 text-center">
        <p className="text-[10px] text-slate-400 font-normal">
          BMDC Reg. Compliant Platform
        </p>
        <p className="text-[9px] text-slate-400 font-mono mt-0.5 opacity-60">
          v1.4.0 (Offline Optimized)
        </p>
      </div>
    </aside>
  );
}
