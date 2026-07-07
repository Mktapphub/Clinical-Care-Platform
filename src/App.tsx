import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Sidebar from './components/Sidebar';
import BottomBar from './components/BottomBar';
import DashboardOverview from './components/DashboardOverview';
import DoctorDirectory from './components/DoctorDirectory';
import EhrPortal from './components/EhrPortal';
import EducationLibrary from './components/EducationLibrary';
import BloodMatching from './components/BloodMatching';
import DrugDirectory from './components/DrugDirectory';

import { 
  mockDoctors, 
  mockDrugs, 
  mockDonors, 
  mockEducation, 
  initialEhrRecords, 
  initialAppointments 
} from './data/mockData';

import { Appointment, EhrRecord, BloodDonor } from './types';
import { ShieldAlert, Bell, Sparkles } from 'lucide-react';

export default function App() {
  // Navigation State
  const [activeTab, setActiveTab] = useState<string>('dashboard');

  // Unified States (persisted locally inside the secure enclave session)
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('care_appointments');
    return saved ? JSON.parse(saved) : initialAppointments;
  });

  const [records, setRecords] = useState<EhrRecord[]>(() => {
    const saved = localStorage.getItem('care_ehr_records');
    return saved ? JSON.parse(saved) : initialEhrRecords;
  });

  const [donors, setDonors] = useState<BloodDonor[]>(() => {
    const saved = localStorage.getItem('care_blood_donors');
    return saved ? JSON.parse(saved) : mockDonors;
  });

  const [reminders, setReminders] = useState<Array<{ id: string; drugName: string; time: string; dosage: string }>>(() => {
    const saved = localStorage.getItem('care_dosage_reminders');
    return saved ? JSON.parse(saved) : [
      { id: 'rem-1', drugName: 'Napa Extend', time: '08:00', dosage: '1 Tablet' },
      { id: 'rem-2', drugName: 'Seclo', time: '21:00', dosage: '1 Capsule' }
    ];
  });

  // Biometric Enclave Cryptographic Vault Security State
  const [isVaultLocked, setIsVaultLocked] = useState<boolean>(true);

  // Synchronize localStorage
  useEffect(() => {
    localStorage.setItem('care_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('care_ehr_records', JSON.stringify(records));
  }, [records]);

  useEffect(() => {
    localStorage.setItem('care_blood_donors', JSON.stringify(donors));
  }, [donors]);

  useEffect(() => {
    localStorage.setItem('care_dosage_reminders', JSON.stringify(reminders));
  }, [reminders]);

  // Action: Schedule Appointment
  const handleBookAppointment = (apptData: Omit<Appointment, 'id' | 'status'>) => {
    const newAppointment: Appointment = {
      ...apptData,
      id: `apt-${Date.now()}`,
      status: 'upcoming'
    };
    setAppointments((prev) => [newAppointment, ...prev]);
  };

  // Action: Append EHR Record
  const handleAddRecord = (newRecord: EhrRecord) => {
    setRecords((prev) => [newRecord, ...prev]);
  };

  // Action: Register Donor
  const handleRegisterDonor = (donorData: Omit<BloodDonor, 'id' | 'donationCount'>) => {
    const newDonor: BloodDonor = {
      ...donorData,
      id: `donor-${Date.now()}`,
      donationCount: 0
    };
    setDonors((prev) => [newDonor, ...prev]);
  };

  // Action: Add Reminder
  const handleAddReminder = (remData: { drugName: string; time: string; dosage: string }) => {
    const newReminder = {
      ...remData,
      id: `rem-${Date.now()}`
    };
    setReminders((prev) => [newReminder, ...prev]);
  };

  // Action: Remove Reminder
  const handleRemoveReminder = (id: string) => {
    setReminders((prev) => prev.filter(r => r.id !== id));
  };

  // Switch tabs & reset scroll position
  const handleNavigate = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div id="portal-root" className="flex min-h-screen bg-slate-50/50">
      
      {/* Desktop Persistent Sidebar Navigation */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={handleNavigate} 
        isLocked={isVaultLocked}
        onLockToggle={() => setIsVaultLocked(!isVaultLocked)}
      />

      {/* Main Adaptive Layout Canvas */}
      <main className="flex-1 flex flex-col min-h-screen pb-20 md:pb-6 overflow-x-hidden">
        
        {/* Navigation/Advisory Top Header */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100/60 px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="md:hidden w-8 h-8 rounded-lg bg-sky-600 flex items-center justify-center text-white text-xs font-bold font-display">
              CC
            </span>
            <div className="text-left">
              <span className="text-[10px] text-sky-600 font-bold uppercase tracking-wider block">
                Primary Medical Enclave
              </span>
              <span className="text-xs font-bold text-slate-700">
                Patient MRN-2026-9843
              </span>
            </div>
          </div>

          {/* Quick Info notifications banner */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-50 border border-slate-100 text-slate-500 text-[10px] font-semibold">
              <Sparkles className="w-3 h-3 text-sky-500 animate-pulse" />
              <span>Low-bandwidth optimized mode active</span>
            </div>
            
            {/* Quick alert notifications badge */}
            <div className="relative w-8 h-8 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-700 hover:bg-slate-100 transition-all cursor-pointer" onClick={() => alert('Diagnostic update: Vitals trend synchronized successfully.')}>
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-sky-500" />
              <Bell className="w-4 h-4" />
            </div>
          </div>
        </header>

        {/* Unified Route/Tab Rendering Engine */}
        <div className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-7xl w-full mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'dashboard' && (
                <DashboardOverview 
                  appointments={appointments}
                  doctors={mockDoctors}
                  records={records}
                  onNavigate={handleNavigate}
                  onEmergencyTrigger={() => handleNavigate('blood')}
                />
              )}

              {activeTab === 'doctors' && (
                <DoctorDirectory 
                  doctors={mockDoctors}
                  appointments={appointments}
                  onBookAppointment={handleBookAppointment}
                />
              )}

              {activeTab === 'ehr' && (
                <EhrPortal 
                  records={records}
                  onAddRecord={handleAddRecord}
                  isLocked={isVaultLocked}
                  onUnlock={() => setIsVaultLocked(false)}
                  onLockToggle={() => setIsVaultLocked(!isVaultLocked)}
                />
              )}

              {activeTab === 'library' && (
                <EducationLibrary 
                  educationData={mockEducation}
                />
              )}

              {activeTab === 'blood' && (
                <BloodMatching 
                  donors={donors}
                  onRegisterDonor={handleRegisterDonor}
                />
              )}

              {activeTab === 'drugs' && (
                <DrugDirectory 
                  drugs={mockDrugs}
                  reminders={reminders}
                  onAddReminder={handleAddReminder}
                  onRemoveReminder={handleRemoveReminder}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

      </main>

      {/* Mobile Persistent Bottom Navigation Bar */}
      <BottomBar activeTab={activeTab} setActiveTab={handleNavigate} />
    </div>
  );
}
