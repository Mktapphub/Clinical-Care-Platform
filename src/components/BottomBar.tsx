import React from 'react';
import { LayoutDashboard, Stethoscope, FolderHeart, BookOpenText, Droplet, Pill } from 'lucide-react';
import { motion } from 'motion/react';

interface BottomBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function BottomBar({ activeTab, setActiveTab }: BottomBarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'doctors', label: 'Doctors', icon: Stethoscope },
    { id: 'ehr', label: 'Records', icon: FolderHeart },
    { id: 'library', label: 'Library', icon: BookOpenText },
    { id: 'blood', label: 'Blood', icon: Droplet },
    { id: 'drugs', label: 'Drugs', icon: Pill },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-t border-slate-100/80 px-2 pb-safe shadow-[0_-4px_20px_rgba(0,0,0,0.03)]">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="relative flex flex-col items-center justify-center flex-1 h-full py-1 text-center group transition-colors min-w-[50px] cursor-pointer"
              style={{ minHeight: '44px' }} // Touch target guidelines compliance
            >
              {/* Tap Indicator Ring */}
              {isActive && (
                <motion.div
                  layoutId="active-bottom-indicator"
                  className="absolute inset-x-2 top-1 h-1 rounded-full bg-sky-600"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              <IconComponent 
                className={`w-5 h-5 mb-0.5 transition-all ${
                  isActive 
                    ? 'text-sky-600 scale-110 stroke-[1.8]' 
                    : 'text-slate-400 group-active:scale-95 stroke-[1.5]'
                }`} 
              />
              <span className={`text-[9px] font-medium leading-none tracking-tight transition-colors ${
                isActive ? 'text-sky-600 font-semibold' : 'text-slate-400 font-normal'
              }`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
