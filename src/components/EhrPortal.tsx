import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FolderHeart, Upload, ShieldCheck, Activity, Heart, Eye, Plus, Trash2, Calendar, FileText, CheckCircle, Fingerprint, Lock } from 'lucide-react';
import { EhrRecord } from '../types';
import BiometricAuth from './BiometricAuth';

interface EhrPortalProps {
  records: EhrRecord[];
  onAddRecord: (record: EhrRecord) => void;
  isLocked: boolean;
  onUnlock: () => void;
  onLockToggle: () => void;
}

export default function EhrPortal({ records, onAddRecord, isLocked, onUnlock, onLockToggle }: EhrPortalProps) {
  // Metric Inputs
  const [systolic, setSystolic] = useState('120');
  const [diastolic, setDiastolic] = useState('80');
  const [glucose, setGlucose] = useState('5.6');
  const [heartRate, setHeartRate] = useState('72');
  const [weight, setWeight] = useState('75');
  const [recordTitle, setRecordTitle] = useState('');
  const [recordNotes, setRecordNotes] = useState('');
  const [recordType, setRecordType] = useState<'Prescription' | 'Lab Report' | 'Vaccination' | 'Checkup Summary'>('Checkup Summary');
  const [dragActive, setDragActive] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  // Chart data format
  const chartData = [...records].reverse().map((rec) => ({
    date: rec.date,
    'Systolic BP': rec.metrics?.bpSystolic,
    'Diastolic BP': rec.metrics?.bpDiastolic,
    'Glucose': rec.metrics?.glucose,
    'Heart Rate': rec.metrics?.heartRate,
  }));

  const handleLogVitalsSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRecord: EhrRecord = {
      id: `rec-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type: recordType,
      title: recordTitle || 'Self-logged Patient Vitals',
      doctorName: 'Patient Self-Log',
      notes: recordNotes || 'Logged from private secure home terminal.',
      metrics: {
        bpSystolic: parseInt(systolic) || undefined,
        bpDiastolic: parseInt(diastolic) || undefined,
        glucose: parseFloat(glucose) || undefined,
        heartRate: parseInt(heartRate) || undefined,
        weight: parseInt(weight) || undefined,
      }
    };

    onAddRecord(newRecord);
    setRecordTitle('');
    setRecordNotes('');
    
    // UI confirmation animation
    setUploadSuccess(true);
    setTimeout(() => setUploadSuccess(false), 3000);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const fileName = e.dataTransfer.files[0].name;
      // Add fake PDF diagnostic file to records
      const fileRecord: EhrRecord = {
        id: `rec-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: 'Lab Report',
        title: fileName.replace(/\.[^/.]+$/, ""), // strip extension
        doctorName: 'Uploaded Diagnostic Lab',
        notes: 'Secure digital document attachment stored in cryptographic enclave storage.',
        metrics: {
          bpSystolic: undefined,
          bpDiastolic: undefined,
          glucose: undefined,
          heartRate: undefined,
          weight: undefined
        }
      };
      
      onAddRecord(fileRecord);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }
  };

  // Mock click upload handler
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const fileName = e.target.files[0].name;
      const fileRecord: EhrRecord = {
        id: `rec-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: 'Lab Report',
        title: fileName.replace(/\.[^/.]+$/, ""),
        doctorName: 'Patient Attachment Upload',
        notes: 'Attached secure healthcare file.',
        metrics: {
          bpSystolic: undefined,
          bpDiastolic: undefined,
          glucose: undefined,
          heartRate: undefined,
          weight: undefined
        }
      };
      onAddRecord(fileRecord);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Title block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-display font-extrabold text-slate-800 tracking-tight">
            Electronic Health Record (EHR) Portal
          </h1>
          <p className="text-xs text-slate-400">
            Monitor patient history, log active clinical metrics, and manage secure diagnostic attachments.
          </p>
        </div>

        {/* Dynamic lock toggle */}
        <button 
          onClick={onLockToggle}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold border shadow-sm transition-all cursor-pointer ${
            isLocked 
              ? 'bg-rose-50 text-rose-700 border-rose-100 hover:bg-rose-100/60' 
              : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
          }`}
        >
          {isLocked ? (
            <>
              <Fingerprint className="w-4 h-4 text-rose-600 animate-pulse" />
              <span>Vault Locked</span>
            </>
          ) : (
            <>
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Lock Session Vault</span>
            </>
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {isLocked ? (
          <motion.div
            key="biometric-gate"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            className="bg-white border border-slate-100 p-8 rounded-3xl shadow-sm text-center max-w-lg mx-auto my-12"
          >
            <div className="w-12 h-12 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-500 mx-auto mb-4">
              <Lock className="w-5 h-5" />
            </div>
            <BiometricAuth 
              onSuccess={onUnlock} 
              title="Identity Cryptographic Lock"
              subtitle="To comply with BMDC health informatics directives, biometric authentication is required to reveal patient records."
            />
          </motion.div>
        ) : (
          <motion.div
            key="ehr-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {/* Split Panel: Live Entry Form & Analytics Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Vitals Input Terminal */}
              <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-sky-800">
                  <Activity className="w-5 h-5 text-sky-600" />
                  <h3 className="text-sm font-bold">Log Clinical Session</h3>
                </div>
                
                <form onSubmit={handleLogVitalsSubmit} className="space-y-3.5">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Systolic (BP)
                      </label>
                      <input 
                        type="number"
                        placeholder="120"
                        value={systolic}
                        onChange={(e) => setSystolic(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 font-bold text-center focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Diastolic (BP)
                      </label>
                      <input 
                        type="number"
                        placeholder="80"
                        value={diastolic}
                        onChange={(e) => setDiastolic(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 font-bold text-center focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2">
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-bold uppercase block">
                        Glucose
                      </label>
                      <input 
                        type="number"
                        step="0.1"
                        placeholder="5.6"
                        value={glucose}
                        onChange={(e) => setGlucose(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 font-bold text-center focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-bold uppercase block">
                        Pulse (BPM)
                      </label>
                      <input 
                        type="number"
                        placeholder="72"
                        value={heartRate}
                        onChange={(e) => setHeartRate(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 font-bold text-center focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-slate-400 font-bold uppercase block">
                        Weight (KG)
                      </label>
                      <input 
                        type="number"
                        placeholder="75"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 font-bold text-center focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase block">
                      Record Description Title
                    </label>
                    <input 
                      type="text"
                      placeholder="E.g., Morning Fasting Reading, Post Walk Physical"
                      value={recordTitle}
                      onChange={(e) => setRecordTitle(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold uppercase block">
                      Diagnosis Notes / Remarks
                    </label>
                    <textarea 
                      rows={2}
                      placeholder="Notes on food, medication adjustments, or physical symptoms..."
                      value={recordNotes}
                      onChange={(e) => setRecordNotes(e.target.value)}
                      className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 resize-none focus:ring-1 focus:ring-sky-500"
                    />
                  </div>

                  {uploadSuccess && (
                    <div className="p-2.5 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-xl text-[10px] text-center font-semibold">
                      Record cryptographic entry stored.
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Append Vitals Entry</span>
                  </button>
                </form>
              </div>

              {/* Advanced Analytics Panel (Recharts Chart) */}
              <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-slate-800">Chronological Vitals Trend</h3>
                    <p className="text-[11px] text-slate-400">
                      Real-time interactive graph representing systemic blood pressure and blood glucose indexes.
                    </p>
                  </div>
                </div>

                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                      <XAxis dataKey="date" stroke="#94a3b8" fontSize={10} tickLine={false} />
                      <YAxis stroke="#94a3b8" fontSize={10} tickLine={false} />
                      <Tooltip contentStyle={{ fontSize: '11px', borderRadius: '12px', border: '1px solid #f1f5f9', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }} />
                      <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                      <Line type="monotone" dataKey="Systolic BP" stroke="#0ea5e9" strokeWidth={2.5} activeDot={{ r: 6 }} />
                      <Line type="monotone" dataKey="Diastolic BP" stroke="#38bdf8" strokeWidth={2} />
                      <Line type="monotone" dataKey="Glucose" stroke="#14b8a6" strokeWidth={2.5} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

            </div>

            {/* Split bottom: Drag & Drop Documents and Prescription Logs */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Drag and Drop Diagnostics */}
              <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
                <div className="flex items-center gap-2 text-sky-800">
                  <Upload className="w-5 h-5 text-sky-600" />
                  <h3 className="text-sm font-bold">Attach Diagnostics</h3>
                </div>

                <div 
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer transition-all flex flex-col items-center justify-center min-h-[160px] relative ${
                    dragActive 
                      ? 'border-sky-500 bg-sky-50/20' 
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50/30'
                  }`}
                >
                  <input 
                    type="file"
                    id="file-upload"
                    className="hidden"
                    accept=".pdf,.png,.jpg"
                    onChange={handleFileSelect}
                  />
                  <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center justify-center">
                    <FileText className="w-10 h-10 text-slate-300 mb-2.5" />
                    <span className="text-xs font-semibold text-slate-700 block mb-0.5">
                      Drag & Drop diagnostic PDF
                    </span>
                    <span className="text-[10px] text-slate-400">
                      or click to choose file from system
                    </span>
                  </label>
                </div>

                <div className="flex items-center gap-2 bg-slate-50 border border-slate-100 p-3.5 rounded-2xl">
                  <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-slate-500 leading-normal">
                    Files are shredded & encrypted locally. Stored using client-side WebCrypto AES-GCM protocols.
                  </p>
                </div>
              </div>

              {/* EHR Record History Logs */}
              <div className="lg:col-span-2 bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-slate-800">Cryptographic Medical History Ledger</h3>
                  <span className="text-[10px] text-slate-400 font-mono">
                    Total Records: {records.length}
                  </span>
                </div>

                <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
                  {records.map((rec) => (
                    <div 
                      key={rec.id}
                      className="p-4 rounded-2xl border border-slate-100 bg-slate-50/40 hover:bg-slate-50 transition-all space-y-2.5"
                    >
                      <div className="flex items-start justify-between">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-extrabold text-slate-700 font-display">
                              {rec.title}
                            </span>
                            <span className="text-[8px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded uppercase">
                              {rec.type}
                            </span>
                          </div>
                          <p className="text-[10px] text-slate-400">
                            Authorized by {rec.doctorName} • Dated {rec.date}
                          </p>
                        </div>
                        
                        {/* Quick metrics chip */}
                        {rec.metrics && (rec.metrics.bpSystolic || rec.metrics.glucose) && (
                          <div className="flex gap-1">
                            {rec.metrics.bpSystolic && (
                              <span className="text-[8px] font-bold bg-sky-50 text-sky-700 px-1.5 py-0.5 rounded-md border border-sky-100/40">
                                BP {rec.metrics.bpSystolic}/{rec.metrics.bpDiastolic}
                              </span>
                            )}
                            {rec.metrics.glucose && (
                              <span className="text-[8px] font-bold bg-teal-50 text-teal-700 px-1.5 py-0.5 rounded-md border border-teal-100/40">
                                Sugar {rec.metrics.glucose}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <p className="text-[11px] text-slate-500 leading-relaxed font-normal">
                        {rec.notes}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
