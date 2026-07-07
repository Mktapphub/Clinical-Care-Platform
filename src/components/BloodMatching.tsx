import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Droplet, Search, Phone, ShieldAlert, CheckCircle, PlusCircle, Filter, MapPin, Sparkles, Check, Heart, ExternalLink } from 'lucide-react';
import { BloodDonor, BloodGroup } from '../types';

interface BloodMatchingProps {
  donors: BloodDonor[];
  onRegisterDonor: (donor: Omit<BloodDonor, 'id' | 'donationCount'>) => void;
}

export default function BloodMatching({ donors, onRegisterDonor }: BloodMatchingProps) {
  const [selectedGroup, setSelectedGroup] = useState<string>('All');
  const [selectedDivision, setSelectedDivision] = useState<string>('All');
  const [isRegistering, setIsRegistering] = useState(false);
  const [regSuccess, setRegSuccess] = useState(false);

  // Form states
  const [name, setName] = useState('');
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>('A+');
  const [division, setDivision] = useState<'Dhaka' | 'Chattogram' | 'Sylhet' | 'Rajshahi' | 'Khulna' | 'Barishal' | 'Rangpur' | 'Mymensingh'>('Dhaka');
  const [area, setArea] = useState('');
  const [phone, setPhone] = useState('');
  const [availableNow, setAvailableNow] = useState(true);

  // Call simulation state
  const [callingDonor, setCallingDonor] = useState<BloodDonor | null>(null);

  const bloodGroups: string[] = ['All', 'A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const divisions = ['All', 'Dhaka', 'Chattogram', 'Sylhet', 'Rajshahi', 'Khulna', 'Barishal', 'Rangpur', 'Mymensingh'];

  // Filtered lists
  const filteredDonors = donors.filter((donor) => {
    const matchesGroup = selectedGroup === 'All' || donor.bloodGroup === selectedGroup;
    const matchesDivision = selectedDivision === 'All' || donor.division === selectedDivision;
    return matchesGroup && matchesDivision;
  });

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !area || !phone) return;

    onRegisterDonor({
      name,
      bloodGroup,
      division,
      area,
      areaBn: area, // mock matching
      phone,
      lastDonatedDate: '2026-01-10', // mock
      availableNow
    });

    // Reset Form
    setName('');
    setArea('');
    setPhone('');
    setRegSuccess(true);
    
    setTimeout(() => {
      setRegSuccess(false);
      setIsRegistering(false);
    }, 3000);
  };

  return (
    <div className="space-y-6">
      {/* Title Block */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-xl font-display font-extrabold text-slate-800 tracking-tight">
            Emergency Blood Matching Network
          </h1>
          <p className="text-xs text-slate-400">
            Locate available registered blood donors and submit immediate requests for blood transfusions.
          </p>
        </div>

        {/* Action button */}
        <button
          onClick={() => setIsRegistering(!isRegistering)}
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-md shadow-rose-600/10 hover:shadow-rose-600/20 transition-all cursor-pointer self-start sm:self-auto"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Register as Blood Donor</span>
        </button>
      </div>

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Side: Filter Panels and listings */}
        <div className="lg:col-span-2 space-y-5">
          
          {/* Filters Bar Card */}
          <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm space-y-4">
            <div className="flex items-center gap-1.5 text-rose-700">
              <Filter className="w-4 h-4 text-rose-600" />
              <h3 className="text-xs font-bold uppercase tracking-wider">Search Parameters</h3>
            </div>

            {/* Blood Groups selection list */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Filter Blood Group</span>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {bloodGroups.map((group) => (
                  <button
                    key={group}
                    onClick={() => setSelectedGroup(group)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border cursor-pointer ${
                      selectedGroup === group
                        ? 'bg-rose-600 text-white border-rose-600 shadow-sm shadow-rose-600/10'
                        : 'bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>
            </div>

            {/* Division Filter */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-400 font-bold uppercase block">Filter division (Bangladesh)</span>
              <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
                {divisions.map((div) => (
                  <button
                    key={div}
                    onClick={() => setSelectedDivision(div)}
                    className={`px-3.5 py-1.5 rounded-xl text-[11px] font-semibold transition-all border cursor-pointer whitespace-nowrap ${
                      selectedDivision === div
                        ? 'bg-slate-800 text-white border-slate-800 shadow-sm'
                        : 'bg-slate-50 text-slate-500 border-slate-100 hover:bg-slate-100'
                    }`}
                  >
                    {div === 'All' ? 'All Divisions' : div}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Donors Lists Ledger */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-xs font-medium px-2">
              <span className="text-slate-400">Matched Registered Donors</span>
              <span className="text-slate-500 font-bold">Total: {filteredDonors.length} Profiles</span>
            </div>

            {filteredDonors.length > 0 ? (
              filteredDonors.map((donor) => (
                <div 
                  key={donor.id}
                  className="bg-white border border-slate-100 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all flex items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4">
                    {/* Big Group Badge */}
                    <div className="w-12 h-12 rounded-2xl bg-rose-50 border border-rose-100 flex items-center justify-center text-rose-600 font-display font-extrabold text-base relative">
                      <Droplet className="w-9 h-9 opacity-15 absolute fill-rose-500 text-rose-500" />
                      <span className="relative z-10">{donor.bloodGroup}</span>
                    </div>

                    <div className="space-y-0.5">
                      <h4 className="text-xs font-extrabold text-slate-800">
                        {donor.name}
                      </h4>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 font-medium">
                        <MapPin className="w-3.5 h-3.5 text-rose-500" />
                        <span>{donor.area} ({donor.division})</span>
                      </p>
                      
                      <div className="flex gap-2 pt-1 text-[9px] font-bold">
                        {donor.availableNow ? (
                          <span className="text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">
                            Available Now
                          </span>
                        ) : (
                          <span className="text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded">
                            Last Donated: {donor.lastDonatedDate}
                          </span>
                        )}
                        <span className="text-slate-400 font-semibold bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">
                          Donation Count: {donor.donationCount}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Call action */}
                  <button
                    onClick={() => donor.availableNow ? setCallingDonor(donor) : alert('Donor currently inactive')}
                    className={`p-3 rounded-xl transition-all cursor-pointer ${
                      donor.availableNow 
                        ? 'bg-rose-50 border border-rose-100 text-rose-600 hover:bg-rose-100/50' 
                        : 'bg-slate-50 border border-slate-100 text-slate-300'
                    }`}
                  >
                    <Phone className="w-4 h-4 fill-current" />
                  </button>
                </div>
              ))
            ) : (
              <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400 space-y-2">
                <p className="text-xs">No active donors found in this segment.</p>
              </div>
            )}
          </div>

        </div>

        {/* Right side: Register Donor or emergency instruction widget */}
        <div className="sticky top-6 space-y-6">
          <AnimatePresence mode="wait">
            {isRegistering ? (
              <motion.div
                key="register-form"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4"
              >
                <div>
                  <span className="text-[10px] bg-rose-50 text-rose-700 px-2 py-0.5 rounded font-bold uppercase">
                    Register Form
                  </span>
                  <h3 className="text-sm font-display font-extrabold text-slate-800 mt-2">
                    Become a Life-saving Donor
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1">
                    Your details remain encrypted inside our privacy enclave. No unsolicited marketing will contact you.
                  </p>
                </div>

                {regSuccess ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 text-center rounded-2xl space-y-2"
                  >
                    <div className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-sm">
                      <Check className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs font-bold">Successfully Registered</h4>
                    <p className="text-[10px]">Your listing is now active in our blood donor match ledger.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Full Name
                      </label>
                      <input 
                        type="text"
                        placeholder="E.g., Tanvir Rahman"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-rose-500"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase block">
                          Blood Group
                        </label>
                        <select
                          value={bloodGroup}
                          onChange={(e) => setBloodGroup(e.target.value as BloodGroup)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-rose-500"
                        >
                          {bloodGroups.filter(g => g !== 'All').map(g => (
                            <option key={g} value={g}>{g}</option>
                          ))}
                        </select>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] text-slate-400 font-bold uppercase block">
                          Division
                        </label>
                        <select
                          value={division}
                          onChange={(e) => setDivision(e.target.value as any)}
                          className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-rose-500"
                        >
                          {divisions.filter(d => d !== 'All').map(d => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Area / Location (BD)
                      </label>
                      <input 
                        type="text"
                        placeholder="E.g., Banani, Dhaka"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-rose-500"
                        required
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 font-bold uppercase block">
                        Direct Phone Contact
                      </label>
                      <input 
                        type="tel"
                        placeholder="E.g., +8801700000000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-xl text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-rose-500"
                        required
                      />
                    </div>

                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox"
                        id="available-check"
                        checked={availableNow}
                        onChange={(e) => setAvailableNow(e.target.checked)}
                        className="rounded text-rose-500 focus:ring-rose-500"
                      />
                      <label htmlFor="available-check" className="text-xs text-slate-500">
                        I am available for active matching calls now.
                      </label>
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-2xl shadow-md shadow-rose-600/10 transition-all cursor-pointer"
                    >
                      Register Donor Ledger Profile
                    </button>
                  </form>
                )}
              </motion.div>
            ) : (
              <div className="bg-slate-50 border border-slate-200/50 p-6 rounded-3xl text-center space-y-4">
                <ShieldAlert className="w-8 h-8 text-rose-500 mx-auto" />
                <h3 className="text-xs font-bold text-slate-600 uppercase tracking-wider">Red Crescent Compliance</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  We adhere to international medical standards for voluntary, non-remunerated blood donation networks. Do NOT trade blood commercially.
                </p>
                <div className="p-3.5 bg-white border border-slate-100 rounded-2xl text-left text-[10px] text-slate-500 leading-normal">
                  <span className="font-bold block text-slate-700 mb-1">Donor Requirements:</span>
                  • Age between 18 and 60 years<br />
                  • Weight exceeding 45 KG<br />
                  • No recent clinical surgeries in the last 6 months
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

      {/* CALL DIALER POPUP SIMULATOR */}
      <AnimatePresence>
        {callingDonor && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="bg-white border border-slate-100 max-w-sm w-full p-6 rounded-3xl text-center space-y-5 shadow-2xl relative overflow-hidden"
            >
              {/* Pulsing red circles behind phone */}
              <div className="absolute inset-x-0 top-6 flex justify-center pointer-events-none">
                <div className="w-24 h-24 rounded-full border border-rose-100 animate-pulse-ring" />
              </div>

              <div className="relative z-10 w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center mx-auto shadow-md">
                <Phone className="w-5 h-5 fill-current" />
              </div>

              <div className="space-y-1 relative z-10">
                <span className="text-[9px] font-bold bg-rose-50 text-rose-700 px-2 py-0.5 rounded-full">
                  Emergency Medical Call Channel
                </span>
                <h3 className="text-base font-display font-bold text-slate-800 pt-2">
                  Contacting {callingDonor.name}
                </h3>
                <p className="text-xs text-slate-400">
                  {callingDonor.area} ({callingDonor.division})
                </p>
              </div>

              <p className="text-[11px] text-slate-500 leading-relaxed px-2">
                Ask clearly for blood group <strong className="text-rose-600 font-extrabold text-sm">{callingDonor.bloodGroup}</strong>. Always arrange secure clinical environments (e.g., reputable hospitals) for physical transfusion.
              </p>

              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => setCallingDonor(null)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 text-xs font-semibold transition-all cursor-pointer"
                >
                  Disconnect
                </button>
                <a
                  href={`tel:${callingDonor.phone}`}
                  onClick={() => setCallingDonor(null)}
                  className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold shadow-md shadow-rose-600/15 transition-all flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Call {callingDonor.phone}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
