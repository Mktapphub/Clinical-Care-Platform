import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Pill, Search, Clock, Plus, Bell, Trash2, Heart, ShieldCheck, Sparkles, AlertCircle, Check, Info } from 'lucide-react';
import { Drug } from '../types';

interface DrugDirectoryProps {
  drugs: Drug[];
  reminders: Array<{ id: string; drugName: string; time: string; dosage: string }>;
  onAddReminder: (reminder: { drugName: string; time: string; dosage: string }) => void;
  onRemoveReminder: (id: string) => void;
}

export default function DrugDirectory({ drugs, reminders, onAddReminder, onRemoveReminder }: DrugDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [reminderDrug, setReminderDrug] = useState<Drug | null>(null);
  const [reminderTime, setReminderTime] = useState('08:00');
  const [reminderDosage, setReminderDosage] = useState('1 Tablet');
  const [reminderSuccess, setReminderSuccess] = useState(false);

  const categories = ['All', 'Antipyretic', 'Antibiotic', 'Antihistamine', 'Antihypertensive', 'Antidiabetic', 'Analgesic', 'Gastric'];

  // Filtering matching
  const filteredDrugs = drugs.filter((drug) => {
    const matchesSearch = drug.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          drug.genericName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          drug.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || drug.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleAddReminderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reminderDrug || !reminderTime || !reminderDosage) return;

    onAddReminder({
      drugName: reminderDrug.name,
      time: reminderTime,
      dosage: reminderDosage,
    });

    setReminderSuccess(true);
    setTimeout(() => {
      setReminderSuccess(false);
      setReminderDrug(null);
    }, 2500);
  };

  return (
    <div className="space-y-6">
      {/* Header section */}
      <div className="space-y-1">
        <h1 className="text-xl font-display font-extrabold text-slate-800 tracking-tight">
          Clinical Drug Directory & Reminders
        </h1>
        <p className="text-xs text-slate-400">
          Search local brand names, review chemical indications, side effects, and configure dosage reminders in your enclave.
        </p>
      </div>

      {/* Search and Category Pill Filters */}
      <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search brand names, chemical structures, or manufacturers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50/60 border border-slate-100 rounded-xl text-xs placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-slate-800 font-medium"
          />
        </div>
        
        {/* Scrollable category options */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none shrink-0 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-sky-600 text-white border-sky-600 shadow-sm shadow-sky-600/10'
                  : 'bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100'
              }`}
            >
              {cat === 'All' ? 'All Drug Types' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Directory Ledger vs Reminders Panel */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        
        {/* Directory Listings Ledger */}
        <div className="xl:col-span-2 space-y-4">
          {filteredDrugs.length > 0 ? (
            filteredDrugs.map((drug) => (
              <div 
                key={drug.id}
                className="bg-white border border-slate-100 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all space-y-3.5"
              >
                {/* Header info */}
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-50 pb-3">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-extrabold text-slate-800 font-display">
                        {drug.name}
                      </h3>
                      <span className="text-[9px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                        {drug.strength}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">
                      Generic: <strong className="text-sky-600 font-semibold">{drug.genericName}</strong> • {drug.dosageForm}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-[9px] font-bold uppercase text-slate-400 block">Unit Cost</span>
                    <span className="text-xs font-extrabold text-slate-700">৳{drug.price} BDT</span>
                  </div>
                </div>

                {/* Info panels */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase block flex items-center gap-1">
                      <Info className="w-3.5 h-3.5 text-sky-500" />
                      <span>Indications (নির্দেশনা)</span>
                    </span>
                    <p className="text-[11px] text-slate-600 leading-normal font-medium">
                      {drug.indications}<br />
                      <span className="text-slate-400 font-normal">{drug.indicationsBn}</span>
                    </p>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase block flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 text-rose-400" />
                      <span>Side Effects (পার্শ্বপ্রতিক্রিয়া)</span>
                    </span>
                    <p className="text-[11px] text-slate-500 leading-normal">
                      {drug.sideEffects}<br />
                      <span className="text-slate-400">{drug.sideEffectsBn}</span>
                    </p>
                  </div>
                </div>

                {/* Brand Footing / Action */}
                <div className="pt-3 border-t border-slate-50 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400 font-medium">
                    Mfg: {drug.manufacturer}
                  </span>
                  
                  <button
                    onClick={() => {
                      setReminderDrug(drug);
                      setReminderSuccess(false);
                    }}
                    className="flex items-center gap-1 text-xs text-sky-600 hover:text-sky-700 font-semibold cursor-pointer"
                  >
                    <Clock className="w-3.5 h-3.5" />
                    <span>Set Dosage Reminder</span>
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400">
              <p className="text-xs">No brand drugs matched your search guidelines.</p>
            </div>
          )}
        </div>

        {/* Right side reminders list & configure reminder panel */}
        <div className="space-y-6 sticky top-6">
          <AnimatePresence mode="wait">
            {reminderDrug ? (
              <motion.div
                key="configure-reminder"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4"
              >
                <div>
                  <span className="text-[10px] bg-sky-100 text-sky-800 px-2 py-0.5 rounded font-bold uppercase">
                    Med Reminder Engine
                  </span>
                  <h3 className="text-sm font-display font-bold text-slate-800 mt-2">
                    Schedule {reminderDrug.name}
                  </h3>
                  <p className="text-[10px] text-slate-400">
                    Set recurring timing prompts for medication adherence.
                  </p>
                </div>

                {reminderSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl text-[10px] text-center font-bold"
                  >
                    Reminder registered in secure enclave log.
                  </motion.div>
                ) : (
                  <form onSubmit={handleAddReminderSubmit} className="space-y-3.5">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Dosage Timing
                      </label>
                      <input 
                        type="time"
                        value={reminderTime}
                        onChange={(e) => setReminderTime(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Quantity / Strength
                      </label>
                      <select
                        value={reminderDosage}
                        onChange={(e) => setReminderDosage(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-sky-500"
                      >
                        <option value="1 Tablet">1 Tablet</option>
                        <option value="1/2 Tablet">1/2 Tablet</option>
                        <option value="2 Tablets">2 Tablets</option>
                        <option value="1 Capsule">1 Capsule</option>
                        <option value="1 Spoon (5ml) Syrup">1 Spoon (5ml) Syrup</option>
                      </select>
                    </div>

                    <div className="pt-2 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setReminderDrug(null)}
                        className="flex-1 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-semibold hover:bg-slate-50 transition-all cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="flex-1 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold transition-all cursor-pointer"
                      >
                        Confirm Reminder
                      </button>
                    </div>
                  </form>
                )}
              </motion.div>
            ) : (
              <div className="bg-slate-50 border border-slate-200/50 p-5 rounded-3xl text-center space-y-2">
                <Clock className="w-8 h-8 text-slate-300 mx-auto" />
                <h3 className="text-xs font-bold text-slate-600">Reminder Scheduler</h3>
                <p className="text-[10px] text-slate-400 leading-normal">
                  Configure real-time medicine logs and push alarms. Keep medication schedules synchronized automatically.
                </p>
              </div>
            )}
          </AnimatePresence>

          {/* Active Medication Reminders Log */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Active Enclave Alarms
              </h3>
              <span className="text-[9px] bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded font-bold uppercase">
                Offline active
              </span>
            </div>

            {reminders.length > 0 ? (
              <div className="space-y-2">
                {reminders.map((rem) => (
                  <div 
                    key={rem.id}
                    className="p-3 bg-slate-50/60 border border-slate-100/60 rounded-xl flex items-center justify-between gap-3.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-sky-50 flex items-center justify-center text-sky-600">
                        <Bell className="w-4 h-4 animate-swing" />
                      </div>
                      <div className="space-y-0.5">
                        <h4 className="text-xs font-bold text-slate-800">
                          {rem.drugName}
                        </h4>
                        <p className="text-[10px] text-slate-400 font-medium">
                          Take {rem.dosage} at <strong className="text-slate-600 font-bold">{rem.time}</strong>
                        </p>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveReminder(rem.id)}
                      className="text-slate-300 hover:text-rose-500 p-1.5 transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 rounded-2xl border border-dashed border-slate-200 text-center text-[10px] text-slate-400">
                No active dosage schedules. Configure reminders above to ensure adherence.
              </div>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
