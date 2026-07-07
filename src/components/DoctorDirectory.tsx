import React, { useState } from 'react';
import { Search, Stethoscope, Star, Heart, Calendar, Clock, Sparkles, ShieldCheck, Check, Filter } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Doctor, Appointment } from '../types';

interface DoctorDirectoryProps {
  doctors: Doctor[];
  appointments: Appointment[];
  onBookAppointment: (appointment: Omit<Appointment, 'id' | 'status'>) => void;
}

export default function DoctorDirectory({ doctors, appointments, onBookAppointment }: DoctorDirectoryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>('All');
  const [selectedDocForBooking, setSelectedDocForBooking] = useState<Doctor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string>('');
  const [patientName, setPatientName] = useState('Minhajul');
  const [patientPhone, setPatientPhone] = useState('+8801700112233');
  const [symptoms, setSymptoms] = useState('');
  const [bookingDate, setBookingDate] = useState('2026-07-08');
  const [successBookingId, setSuccessBookingId] = useState<string | null>(null);

  // Get distinct specialties
  const specialties = ['All', 'Cardiology', 'Pediatrics (Child Care)', 'Gynecology & Obstetrics', 'Endocrinology (Diabetes)', 'Orthopedics', 'Dermatology & Venereology'];

  // Filter logic
  const filteredDoctors = doctors.filter((doc) => {
    const matchesSearch = doc.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          doc.hospital.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          doc.specialty.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = selectedSpecialty === 'All' || doc.specialty.includes(selectedSpecialty.split(' ')[0]);
    return matchesSearch && matchesSpecialty;
  });

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDocForBooking || !selectedSlot) return;

    onBookAppointment({
      doctorId: selectedDocForBooking.id,
      doctorName: selectedDocForBooking.name,
      doctorSpecialty: selectedDocForBooking.specialty,
      date: bookingDate,
      timeSlot: selectedSlot,
      patientName,
      patientPhone,
      symptoms
    });

    setSuccessBookingId(selectedDocForBooking.id);
    setSelectedSlot('');
    setSymptoms('');

    // Clear success banner after 4 seconds
    setTimeout(() => {
      setSuccessBookingId(null);
      setSelectedDocForBooking(null);
    }, 4000);
  };

  return (
    <div className="space-y-6">
      {/* Title section */}
      <div className="space-y-1">
        <h1 className="text-xl font-display font-extrabold text-slate-800 tracking-tight">
          Find Trusted Clinical Specialists
        </h1>
        <p className="text-xs text-slate-400">
          Search and book physical or virtual consultation slots with board-certified physicians.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm flex flex-col md:flex-row gap-4 items-center">
        <div className="relative w-full md:flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name, specialist clinical field, or affiliated hospital..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50/60 border border-slate-100 rounded-xl text-xs placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/10 focus:border-sky-500 transition-all text-slate-800"
          />
        </div>
        
        {/* Specialty selection pills */}
        <div className="flex gap-2 w-full overflow-x-auto pb-1 md:pb-0 scrollbar-none shrink-0 md:w-auto">
          <div className="flex gap-1.5">
            {specialties.map((spec) => (
              <button
                key={spec}
                onClick={() => setSelectedSpecialty(spec)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-all cursor-pointer border ${
                  selectedSpecialty === spec
                    ? 'bg-sky-600 text-white border-sky-600 shadow-sm shadow-sky-600/10'
                    : 'bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100'
                }`}
              >
                {spec === 'All' ? 'All Specialties' : spec.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main doctor layout */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-start">
        
        {/* Left pane: doctor listings */}
        <div className="xl:col-span-2 space-y-4">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map((doc) => (
              <div 
                key={doc.id}
                className={`bg-white border p-5 rounded-2xl shadow-sm hover:shadow-md transition-all relative overflow-hidden flex flex-col sm:flex-row gap-5 ${
                  selectedDocForBooking?.id === doc.id ? 'border-sky-500 ring-2 ring-sky-500/5' : 'border-slate-100'
                }`}
              >
                {/* Doctor Avatar */}
                <div className="relative shrink-0">
                  <img 
                    src={doc.image} 
                    alt={doc.name} 
                    className="w-24 h-24 rounded-2xl object-cover border border-slate-100 mx-auto sm:mx-0"
                  />
                  {doc.verified && (
                    <div className="absolute -bottom-1.5 -right-1.5 bg-emerald-500 text-white p-1 rounded-full border-2 border-white shadow-sm flex items-center justify-center">
                      <ShieldCheck className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>

                {/* Professional details */}
                <div className="flex-1 space-y-1.5 text-center sm:text-left">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div className="flex items-center justify-center sm:justify-start gap-2">
                      <h3 className="text-sm font-extrabold text-slate-800 font-display">
                        {doc.name}
                      </h3>
                      <span className="text-[9px] font-bold bg-sky-50 text-sky-700 px-2 py-0.5 rounded border border-sky-100/40">
                        {doc.bmdcReg}
                      </span>
                    </div>
                    <div className="flex items-center justify-center sm:justify-start gap-1 text-[11px] font-semibold text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{doc.rating}</span>
                      <span className="text-slate-400 font-medium">({doc.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  <p className="text-xs font-semibold text-sky-600">
                    {doc.specialty}
                  </p>
                  
                  <p className="text-[11px] text-slate-500 font-normal leading-relaxed">
                    {doc.degree}
                  </p>

                  <p className="text-[11px] text-slate-400 font-medium">
                    {doc.hospital}
                  </p>

                  <div className="pt-3 border-t border-slate-50 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500">
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Consult Fee</span>
                      <span className="text-sm font-extrabold text-slate-700">৳{doc.fees} BDT</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase font-bold">Experience</span>
                      <span className="text-xs font-semibold text-slate-700">{doc.experienceYears} Years Clinical</span>
                    </div>
                    
                    <button
                      onClick={() => {
                        setSelectedDocForBooking(doc);
                        setSelectedSlot('');
                        setSuccessBookingId(null);
                      }}
                      className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold shadow-sm transition-all cursor-pointer flex items-center gap-1 mx-auto sm:mx-0"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      <span>Select Slots</span>
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="bg-white border border-slate-100 rounded-2xl p-12 text-center space-y-2">
              <p className="text-sm text-slate-400">
                No specialists matched your query. Search with different parameters.
              </p>
            </div>
          )}
        </div>

        {/* Right pane: sticky appointment booking widget */}
        <div className="sticky top-6">
          <AnimatePresence mode="wait">
            {selectedDocForBooking ? (
              <motion.div
                key="booking-engine"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-5"
              >
                {/* Header widget */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] bg-sky-100/60 text-sky-700 px-2 py-0.5 rounded-full font-bold">
                      Booking Engine
                    </span>
                    <h3 className="text-sm font-display font-bold text-slate-800 mt-2">
                      Book {selectedDocForBooking.name}
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      {selectedDocForBooking.specialty}
                    </p>
                  </div>
                  <button 
                    onClick={() => setSelectedDocForBooking(null)}
                    className="text-slate-400 hover:text-slate-600 text-xs font-medium cursor-pointer"
                  >
                    Cancel
                  </button>
                </div>

                {successBookingId === selectedDocForBooking.id ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-emerald-50 border border-emerald-100 p-4 rounded-2xl text-center space-y-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
                      <Check className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold text-emerald-800">Booking Confirmed!</h4>
                    <p className="text-[10px] text-emerald-700 leading-relaxed">
                      Slot registered in system. Confirmation sent to {patientPhone}. Present MRN key at the clinic counter.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-4">
                    {/* Choose date */}
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Consultation Date
                      </label>
                      <input 
                        type="date"
                        min="2026-07-06"
                        max="2026-07-20"
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 font-semibold focus:outline-none focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>

                    {/* Choose time slot */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Select Available Slot
                      </label>
                      <div className="grid grid-cols-2 gap-1.5">
                        {selectedDocForBooking.availabilitySlots.map((slot) => (
                          <button
                            type="button"
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={`p-2 rounded-xl text-center text-xs font-semibold transition-all border cursor-pointer ${
                              selectedSlot === slot 
                                ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                                : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-100'
                            }`}
                          >
                            <Clock className="w-3.5 h-3.5 inline mr-1 opacity-60" />
                            <span>{slot}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Patient input details */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Patient Details
                      </label>
                      <input 
                        type="text"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        placeholder="Patient Full Name"
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500"
                        required
                      />
                      <input 
                        type="tel"
                        value={patientPhone}
                        onChange={(e) => setPatientPhone(e.target.value)}
                        placeholder="Mobile Number"
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500"
                        required
                      />
                    </div>

                    {/* Symptoms notes */}
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Primary Symptoms / Notes
                      </label>
                      <textarea
                        rows={2}
                        value={symptoms}
                        onChange={(e) => setSymptoms(e.target.value)}
                        placeholder="E.g., high blood pressure readings, recurrent headache..."
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-sky-500 resize-none"
                      />
                    </div>

                    {/* Notice */}
                    <div className="p-3 bg-sky-50 rounded-2xl flex gap-2">
                      <Sparkles className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                      <p className="text-[9px] text-sky-800/80 leading-relaxed">
                        Clinical scheduling uses cryptographically secure tokens. Booking values are saved and stored in local enclave records.
                      </p>
                    </div>

                    <button
                      type="submit"
                      disabled={!selectedSlot}
                      className="w-full py-3 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white font-bold text-xs shadow-md shadow-sky-600/15 transition-all disabled:bg-slate-200 disabled:shadow-none cursor-pointer"
                    >
                      Confirm Scheduled Appointment
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              <div className="bg-slate-50 border border-slate-200/50 p-6 rounded-3xl text-center space-y-2 text-slate-400">
                <Stethoscope className="w-8 h-8 text-slate-300 mx-auto" />
                <h3 className="text-xs font-bold text-slate-600">Scheduler Engine</h3>
                <p className="text-[10px] leading-relaxed">
                  Select "Select Slots" on any specialist profile to launch the high-performance reservation portal.
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
