import React from 'react';
import { Activity, Heart, Calendar, ArrowRight, ShieldCheck, Droplet, Bell, Sparkles, Phone, ShieldAlert, Wifi, Pill } from 'lucide-react';
import { motion } from 'motion/react';
import { Doctor, Appointment, EhrRecord } from '../types';

interface DashboardOverviewProps {
  appointments: Appointment[];
  doctors: Doctor[];
  records: EhrRecord[];
  onNavigate: (tab: string) => void;
  onEmergencyTrigger: () => void;
}

export default function DashboardOverview({ appointments, doctors, records, onNavigate, onEmergencyTrigger }: DashboardOverviewProps) {
  // Get latest vital metrics
  const latestRecord = records[0];
  const latestVitals = latestRecord?.metrics || {
    bpSystolic: 120,
    bpDiastolic: 80,
    glucose: 5.6,
    heartRate: 72,
    weight: 75
  };

  // Get next upcoming appointment
  const nextAppt = appointments.find(a => a.status === 'upcoming');
  const matchedDoctor = nextAppt ? doctors.find(d => d.id === nextAppt.doctorId) : null;

  return (
    <div className="space-y-6">
      {/* Reassuring Banner & Enclave Sync Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white border border-slate-100 p-6 rounded-3xl shadow-sm relative overflow-hidden">
        {/* Decorative ambient color spots */}
        <div className="absolute right-0 top-0 w-36 h-36 bg-sky-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute left-1/3 bottom-0 w-24 h-24 bg-teal-500/5 rounded-full blur-xl pointer-events-none" />
        
        <div className="space-y-1 relative z-10">
          <div className="flex items-center gap-1.5 text-sky-600 text-xs font-semibold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-sky-500" />
            <span>CLINICAL ADVISORY • ACTIVE</span>
          </div>
          <h1 className="text-2xl font-display font-extrabold text-slate-800 tracking-tight">
            Assalamu Alaikum, Minhajul
          </h1>
          <p className="text-xs text-slate-400">
            Your metrics are stable. The weather today in Dhaka requires adequate hydration.
          </p>
        </div>

        {/* Sync telemetry bar */}
        <div className="flex items-center gap-3 shrink-0 self-start sm:self-auto bg-slate-50 border border-slate-100/60 px-4 py-2.5 rounded-2xl relative z-10">
          <div className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </div>
          <div className="text-left">
            <div className="text-[10px] font-bold text-slate-600 flex items-center gap-1">
              <Wifi className="w-3 h-3 text-sky-500" />
              <span>Offline-First Synced</span>
            </div>
            <div className="text-[9px] font-mono text-slate-400">
              Encrypted vault active
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Bento Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Col 1 & 2: Vitals & Appointments */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Section: Live Patient Vitals Summary */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-display font-bold text-slate-800">
                  Latest Clinical Vitals
                </h2>
                <p className="text-[11px] text-slate-400">
                  Recorded on {latestRecord?.date || 'Today'} by system enclave
                </p>
              </div>
              <button 
                onClick={() => onNavigate('ehr')}
                className="text-xs text-sky-600 hover:text-sky-700 font-semibold flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>Full Vitals History</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Vitals Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Vital Card 1: Blood Pressure */}
              <div className="p-4 bg-slate-50/60 border border-slate-100 rounded-2xl flex flex-col justify-between min-h-[120px]">
                <div className="flex justify-between items-start">
                  <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600">
                    <Activity className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-sky-100/60 text-sky-700">
                    Optimal
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-display font-extrabold text-slate-800">
                    {latestVitals.bpSystolic}/{latestVitals.bpDiastolic}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-medium uppercase mt-0.5">
                    Blood Pressure (mmHg)
                  </span>
                </div>
              </div>

              {/* Vital Card 2: Blood Glucose */}
              <div className="p-4 bg-slate-50/60 border border-slate-100 rounded-2xl flex flex-col justify-between min-h-[120px]">
                <div className="flex justify-between items-start">
                  <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600">
                    <Heart className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-teal-100/60 text-teal-700">
                    Fasting Ideal
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-display font-extrabold text-slate-800">
                    {latestVitals.glucose}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-medium uppercase mt-0.5">
                    Blood Glucose (mmol/L)
                  </span>
                </div>
              </div>

              {/* Vital Card 3: Heart Rate */}
              <div className="p-4 bg-slate-50/60 border border-slate-100 rounded-2xl flex flex-col justify-between min-h-[120px]">
                <div className="flex justify-between items-start">
                  <div className="w-8 h-8 rounded-lg bg-rose-50 flex items-center justify-center text-rose-500">
                    <Heart className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-rose-100/60 text-rose-700">
                    Normal
                  </span>
                </div>
                <div className="mt-4">
                  <span className="text-2xl font-display font-extrabold text-slate-800">
                    {latestVitals.heartRate}
                  </span>
                  <span className="text-[10px] text-slate-400 block font-medium uppercase mt-0.5">
                    Resting Pulse (BPM)
                  </span>
                </div>
              </div>

            </div>
          </div>

          {/* Section: Upcoming Booking Engine Alert */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-display font-bold text-slate-800">
                  Next Appointment Scheduled
                </h2>
                <p className="text-[11px] text-slate-400">
                  Secure video and in-person slots
                </p>
              </div>
              <button 
                onClick={() => onNavigate('doctors')}
                className="text-xs text-sky-600 hover:text-sky-700 font-semibold flex items-center gap-1 transition-all cursor-pointer"
              >
                <span>Book Doctor</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {nextAppt && matchedDoctor ? (
              <div className="p-4 rounded-2xl border border-slate-100 bg-slate-50/40 hover:bg-slate-50 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div className="flex items-center gap-4">
                  <img 
                    src={matchedDoctor.image} 
                    alt={matchedDoctor.name} 
                    className="w-12 h-12 rounded-xl object-cover border border-slate-100"
                  />
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-slate-800">{matchedDoctor.name}</span>
                      <span className="text-[9px] font-semibold bg-sky-100/60 text-sky-700 px-1.5 py-0.5 rounded">
                        {matchedDoctor.bmdcReg}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">
                      {matchedDoctor.specialty} • {matchedDoctor.hospital}
                    </p>
                    <div className="flex items-center gap-3 text-[10px] text-slate-400 font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-sky-500" />
                        {nextAppt.date}
                      </span>
                      <span>•</span>
                      <span>{nextAppt.timeSlot}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-stretch sm:self-auto">
                  <a 
                    href={`tel:${matchedDoctor.fees}`} // mock dialer
                    className="flex-1 sm:flex-none text-center px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-all"
                  >
                    Reschedule
                  </a>
                  <button 
                    onClick={() => alert('Starting digital clinical consult channel...')}
                    className="flex-1 sm:flex-none px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-md shadow-sky-600/10 hover:shadow-sky-600/20 transition-all"
                  >
                    Launch Telehealth
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-6 rounded-2xl border border-dashed border-slate-200 text-center space-y-3">
                <p className="text-xs text-slate-400">
                  No upcoming medical consults scheduled. Keep a routine evaluation.
                </p>
                <button 
                  onClick={() => onNavigate('doctors')}
                  className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
                >
                  Book Specialist Slot
                </button>
              </div>
            )}
          </div>

        </div>

        {/* Col 3: Quick Action Pane (Emergency Blood & Drug Directory shortcut) */}
        <div className="space-y-6">
          
          {/* Emergency Panic Banner */}
          <div className="bg-gradient-to-br from-rose-50 to-rose-100/40 border border-rose-100 p-6 rounded-3xl shadow-sm space-y-4 relative overflow-hidden">
            <div className="absolute right-0 bottom-0 text-rose-500/10 pointer-events-none">
              <Droplet className="w-24 h-24 stroke-[1]" />
            </div>

            <div className="flex items-center gap-2 text-rose-700">
              <ShieldAlert className="w-5 h-5 shrink-0" />
              <h3 className="text-xs font-bold uppercase tracking-wide">
                Emergency Response
              </h3>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Require blood transfusion urgently? Match immediate active donors registered in our local Dhaka network instantly.
            </p>

            <button
              onClick={onEmergencyTrigger}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shadow-rose-600/15 hover:shadow-rose-600/25 transition-all cursor-pointer"
            >
              <Droplet className="w-4 h-4 fill-white/10" />
              <span>Match Blood Network Now</span>
            </button>
          </div>

          {/* Quick Drug Directory shortcut card */}
          <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-sky-800">
              <Pill className="w-5 h-5 text-sky-600" />
              <h3 className="text-sm font-bold">
                Clinical Drug Directory
              </h3>
            </div>

            <p className="text-xs text-slate-500 leading-relaxed">
              Verify chemical safety, indications, price lists, and side effects of over-the-counter medicine in Bangladesh.
            </p>

            <button 
              onClick={() => onNavigate('drugs')}
              className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-700 font-semibold text-xs border border-slate-100 transition-all cursor-pointer"
            >
              <span>Search Generic Molecules</span>
              <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
            </button>
          </div>

          {/* Security Chip Verification Status */}
          <div className="bg-slate-50 border border-slate-100 p-5 rounded-3xl flex items-start gap-3.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 border border-emerald-100">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800">
                End-to-End Encryption
              </h4>
              <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                Your medical history (EHR) is locked inside your private browser session. No medical diagnostics are shared without explicit biometric approval.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
