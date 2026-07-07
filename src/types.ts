export type BloodGroup = 'A+' | 'A-' | 'B+' | 'B-' | 'AB+' | 'AB-' | 'O+' | 'O-';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  specialtyBn: string;
  degree: string;
  hospital: string;
  hospitalBn: string;
  experienceYears: number;
  rating: number;
  reviewsCount: number;
  image: string;
  verified: boolean;
  fees: number;
  availabilitySlots: string[];
  bmdcReg: string; // BMDC Medical Registration Number for trust badge
}

export interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  doctorSpecialty: string;
  date: string;
  timeSlot: string;
  patientName: string;
  patientPhone: string;
  status: 'upcoming' | 'completed' | 'cancelled';
  prescriptionNotes?: string;
  symptoms?: string;
}

export interface EhrRecord {
  id: string;
  date: string;
  type: 'Prescription' | 'Lab Report' | 'Vaccination' | 'Checkup Summary';
  title: string;
  doctorName: string;
  notes: string;
  metrics?: {
    bpSystolic?: number;
    bpDiastolic?: number;
    glucose?: number; // mmol/L
    heartRate?: number; // bpm
    weight?: number; // kg
  };
}

export interface BloodDonor {
  id: string;
  name: string;
  bloodGroup: BloodGroup;
  division: 'Dhaka' | 'Chattogram' | 'Sylhet' | 'Rajshahi' | 'Khulna' | 'Barishal' | 'Rangpur' | 'Mymensingh';
  area: string;
  areaBn: string;
  phone: string;
  lastDonatedDate: string;
  availableNow: boolean;
  donationCount: number;
}

export interface Drug {
  id: string;
  name: string;
  genericName: string;
  category: 'Antipyretic' | 'Antibiotic' | 'Antihistamine' | 'Antihypertensive' | 'Antidiabetic' | 'Analgesic' | 'Gastric';
  indications: string;
  indicationsBn: string;
  sideEffects: string;
  sideEffectsBn: string;
  dosageForm: 'Tablet' | 'Capsule' | 'Syrup' | 'Injection' | 'Drop';
  strength: string;
  price: number; // in BDT
  manufacturer: string;
}

export interface EducationMedia {
  id: string;
  title: string;
  titleBn: string;
  category: 'Heart Health' | 'Diabetes Care' | 'Maternal Health' | 'Nutrition' | 'Mental Health' | 'General Wellness';
  duration: string;
  type: 'audio' | 'video' | 'article';
  audioUrl?: string;
  videoUrl?: string;
  contentBn: string;
  summary: string;
  summaryBn: string;
  author: string;
  authorDesignation: string;
}
