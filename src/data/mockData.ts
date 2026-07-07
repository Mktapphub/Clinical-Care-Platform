import { Doctor, Drug, BloodDonor, EducationMedia, EhrRecord, Appointment } from '../types';

export const mockDoctors: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Prof. Dr. M. A. Rashid',
    specialty: 'Cardiology',
    specialtyBn: 'কার্ডিওলজি (হৃদরোগ)',
    degree: 'MBBS, FCPS (Medicine), FRCP (Glasgow), FACC (USA)',
    hospital: 'Labaid Cardiac Hospital, Dhaka',
    hospitalBn: 'ল্যাবএইড কার্ডিয়াক হাসপাতাল, ঢাকা',
    experienceYears: 28,
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=250',
    verified: true,
    fees: 1500,
    availabilitySlots: ['09:00 AM', '10:30 AM', '04:00 PM', '05:30 PM', '07:00 PM'],
    bmdcReg: 'BMDC-A-12495'
  },
  {
    id: 'doc-2',
    name: 'Dr. Tasnim Ara',
    specialty: 'Gynecology & Obstetrics',
    specialtyBn: 'গাইনিকোলজি ও অবস্টেট্রিক্স',
    degree: 'MBBS, MS (Gynae), FCPS',
    hospital: 'Square Hospital, Dhaka',
    hospitalBn: 'স্কয়ার হাসপাতাল, ঢাকা',
    experienceYears: 16,
    rating: 4.8,
    reviewsCount: 98,
    image: 'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&q=80&w=250',
    verified: true,
    fees: 1200,
    availabilitySlots: ['10:00 AM', '11:30 AM', '03:00 PM', '04:30 PM', '06:00 PM'],
    bmdcReg: 'BMDC-A-23841'
  },
  {
    id: 'doc-3',
    name: 'Dr. Syed Atiqul Haq',
    specialty: 'Endocrinology (Diabetes)',
    specialtyBn: 'এন্ডোক্রাইনোলজি (ডায়াবেটিস ও হরমোন)',
    degree: 'MBBS, DEM (BIRDEM), MD (Endocrinology)',
    hospital: 'BIRDEM General Hospital, Dhaka',
    hospitalBn: 'বারডেম জেনারেল হাসপাতাল, ঢাকা',
    experienceYears: 19,
    rating: 4.9,
    reviewsCount: 215,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=250',
    verified: true,
    fees: 1500,
    availabilitySlots: ['08:30 AM', '10:00 AM', '11:00 AM', '05:00 PM', '06:30 PM'],
    bmdcReg: 'BMDC-A-15492'
  },
  {
    id: 'doc-4',
    name: 'Dr. Sabrina Yesmin',
    specialty: 'Pediatrics (Child Care)',
    specialtyBn: 'পেডিয়াট্রিক্স (শিশু রোগ)',
    degree: 'MBBS, DCH (Dhaka Shishu Hospital), FCPS (Pediatrics)',
    hospital: 'Dhaka Shishu Hospital, Dhaka',
    hospitalBn: 'ঢাকা শিশু হাসপাতাল, ঢাকা',
    experienceYears: 12,
    rating: 4.7,
    reviewsCount: 84,
    image: 'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?auto=format&fit=crop&q=80&w=250',
    verified: true,
    fees: 1000,
    availabilitySlots: ['09:30 AM', '11:00 AM', '04:00 PM', '05:00 PM'],
    bmdcReg: 'BMDC-A-31295'
  },
  {
    id: 'doc-5',
    name: 'Prof. Dr. Shamsul Alam',
    specialty: 'Orthopedics',
    specialtyBn: 'অর্থোপেডিকস (হাড় ও জোড়)',
    degree: 'MBBS, MS (Ortho), Fellow in Joint Replacement (India)',
    hospital: 'National Institute of Traumatology (NITOR), Dhaka',
    hospitalBn: 'পঙ্গু হাসপাতাল (NITOR), ঢাকা',
    experienceYears: 25,
    rating: 4.8,
    reviewsCount: 110,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=250',
    verified: true,
    fees: 1200,
    availabilitySlots: ['11:00 AM', '12:00 PM', '06:00 PM', '07:30 PM', '08:30 PM'],
    bmdcReg: 'BMDC-A-11048'
  },
  {
    id: 'doc-6',
    name: 'Dr. Nusrat Jahan',
    specialty: 'Dermatology & Venereology',
    specialtyBn: 'চর্ম ও যৌন রোগ',
    degree: 'MBBS, DDV (BSMMU), FCPS (Dermatology)',
    hospital: 'Chittagong Medical College Hospital, Chattogram',
    hospitalBn: 'চট্টগ্রাম মেডিকেল কলেজ হাসপাতাল, চট্টগ্রাম',
    experienceYears: 11,
    rating: 4.6,
    reviewsCount: 67,
    image: 'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&q=80&w=250',
    verified: true,
    fees: 800,
    availabilitySlots: ['03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM'],
    bmdcReg: 'BMDC-A-35411'
  }
];

export const mockDrugs: Drug[] = [
  {
    id: 'drug-1',
    name: 'Napa Extend',
    genericName: 'Paracetamol',
    category: 'Antipyretic',
    indications: 'Fever, mild to moderate pain, headache, toothache, muscle aches.',
    indicationsBn: 'জ্বর, মৃদু থেকে মাঝারি ধরণের ব্যথা, মাথা ব্যথা, দাঁতে ব্যথা এবং পেশীর ব্যথা।',
    sideEffects: 'Generally safe, rarely causes skin rashes or liver impairment in case of high dosage.',
    sideEffectsBn: 'সাধারণত নিরাপদ, অতিমাত্রায় সেবন করলে লিভারের ক্ষতি বা ত্বকে অ্যালার্জি হতে পারে।',
    dosageForm: 'Tablet',
    strength: '665 mg',
    price: 3.5,
    manufacturer: 'Beximco Pharmaceuticals Ltd.'
  },
  {
    id: 'drug-2',
    name: 'Alatrol',
    genericName: 'Cetirizine Hydrochloride',
    category: 'Antihistamine',
    indications: 'Seasonal and perennial allergic rhinitis, runny nose, sneezing, itchy watery eyes.',
    indicationsBn: 'ঋতুভিত্তিক বা সারাবছরের সর্দি, হাঁচি, নাক দিয়ে জল পড়া, এবং চুলকানিযুক্ত লাল চোখ।',
    sideEffects: 'Mild drowsiness, dry mouth, fatigue, headache.',
    sideEffectsBn: 'হালকা ঝিমুনি ভাব, মুখ শুকিয়ে যাওয়া, ক্লান্তি এবং মাথা ব্যথা।',
    dosageForm: 'Tablet',
    strength: '10 mg',
    price: 4.0,
    manufacturer: 'Square Pharmaceuticals PLC'
  },
  {
    id: 'drug-3',
    name: 'Seclo',
    genericName: 'Omeprazole',
    category: 'Gastric',
    indications: 'Gastroesophageal reflux disease (GERD), gastric ulcer, acid acidity, heartburn.',
    indicationsBn: 'গ্যাস্ট্রোইসোফেজিয়াল রিফ্লাক্স ডিজিজ, গ্যাস্ট্রিক আলসার, বুক জ্বালাপোড়া ও অতিরিক্ত অম্লতা।',
    sideEffects: 'Nausea, abdominal pain, diarrhea, flatulence, headache.',
    sideEffectsBn: 'বমি বমি ভাব, পেট ব্যথা, পাতলা পায়খানা, পেটে গ্যাস হওয়া এবং মাথা ব্যথা।',
    dosageForm: 'Capsule',
    strength: '20 mg',
    price: 7.0,
    manufacturer: 'SQUARE Pharmaceuticals PLC'
  },
  {
    id: 'drug-4',
    name: 'Secard',
    genericName: 'Amlodipine Besylate',
    category: 'Antihypertensive',
    indications: 'Treatment of hypertension (high blood pressure), coronary artery disease, angina.',
    indicationsBn: 'উচ্চ রক্তচাপ নিয়ন্ত্রণ, করোনারি ধমনী রোগ এবং বুকে ব্যথার চিকিৎসায় ব্যবহৃত হয়।',
    sideEffects: 'Swelling of ankles or feet (edema), headache, dizziness, flushing, palpitations.',
    sideEffectsBn: 'গোড়ালি বা পা ফুলে যাওয়া, মাথা ব্যথা, মাথা ঘোরা এবং বুক ধড়ফড় করা।',
    dosageForm: 'Tablet',
    strength: '5 mg',
    price: 8.5,
    manufacturer: 'Incepta Pharmaceuticals Ltd.'
  },
  {
    id: 'drug-5',
    name: 'Comet',
    genericName: 'Metformin Hydrochloride',
    category: 'Antidiabetic',
    indications: 'Type 2 diabetes mellitus, particularly in overweight patients when dietary management fails.',
    indicationsBn: 'টাইপ-২ ডায়াবেটিস মেলিটাস নিয়ন্ত্রণ, বিশেষ করে স্থূলকায় রোগীদের ক্ষেত্রে কার্যকরী।',
    sideEffects: 'Loss of appetite, nausea, vomiting, metallic taste, abdominal pain.',
    sideEffectsBn: 'ক্ষুধামন্দা, বমি বমি ভাব, বমি হওয়া, মুখে ধাতব স্বাদ পাওয়া এবং পেট ব্যথা।',
    dosageForm: 'Tablet',
    strength: '500 mg',
    price: 5.0,
    manufacturer: 'Square Pharmaceuticals PLC'
  },
  {
    id: 'drug-6',
    name: 'Fixon',
    genericName: 'Fexofenadine Hydrochloride',
    category: 'Antihistamine',
    indications: 'Relief of symptoms associated with seasonal allergic rhinitis, skin allergy.',
    indicationsBn: 'এলার্জিজনিত সর্দি, অনবরত হাঁচি এবং ত্বকের তীব্র চুলকানি উপশমে ব্যবহৃত হয়।',
    sideEffects: 'Headache, drowsiness, dry mouth, nausea.',
    sideEffectsBn: 'মাথা ব্যথা, হালকা ঘুম ঘুম ভাব, মুখ শুকিয়ে যাওয়া এবং বমি বমি ভাব।',
    dosageForm: 'Tablet',
    strength: '120 mg',
    price: 10.0,
    manufacturer: 'Acme Laboratories Ltd.'
  }
];

export const mockDonors: BloodDonor[] = [
  {
    id: 'donor-1',
    name: 'Ariful Islam Raju',
    bloodGroup: 'O+',
    division: 'Dhaka',
    area: 'Mirpur 10, Dhaka',
    areaBn: 'মিরপুর ১০, ঢাকা',
    phone: '+8801712345678',
    lastDonatedDate: '2026-04-10',
    availableNow: true,
    donationCount: 6
  },
  {
    id: 'donor-2',
    name: 'Sultana Razia',
    bloodGroup: 'AB-',
    division: 'Dhaka',
    area: 'Dhanmondi, Dhaka',
    areaBn: 'ধানমন্ডি, ঢাকা',
    phone: '+8801811223344',
    lastDonatedDate: '2025-11-20',
    availableNow: true,
    donationCount: 3
  },
  {
    id: 'donor-3',
    name: 'Kamrul Hasan',
    bloodGroup: 'A+',
    division: 'Chattogram',
    area: 'Halishahar, Chattogram',
    areaBn: 'হালিশহর, চট্টগ্রাম',
    phone: '+8801511998877',
    lastDonatedDate: '2026-06-01',
    availableNow: false, // Donated recently (< 3 months)
    donationCount: 12
  },
  {
    id: 'donor-4',
    name: 'Farzana Chowdhury',
    bloodGroup: 'B+',
    division: 'Sylhet',
    area: 'Zindabazar, Sylhet',
    areaBn: 'জিন্দাবাজার, সিলেট',
    phone: '+8801911335577',
    lastDonatedDate: '2026-03-15',
    availableNow: true,
    donationCount: 5
  },
  {
    id: 'donor-5',
    name: 'Mahbubur Rahman',
    bloodGroup: 'O-',
    division: 'Rajshahi',
    area: 'Talaimari, Rajshahi',
    areaBn: 'তালাইমারী, রাজশাহী',
    phone: '+8801311776655',
    lastDonatedDate: '2026-01-05',
    availableNow: true,
    donationCount: 8
  },
  {
    id: 'donor-6',
    name: 'Moinul Islam',
    bloodGroup: 'B-',
    division: 'Dhaka',
    area: 'Uttara, Dhaka',
    areaBn: 'উত্তরা, ঢাকা',
    phone: '+8801611445566',
    lastDonatedDate: '2026-05-18',
    availableNow: true,
    donationCount: 4
  }
];

export const mockEducation: EducationMedia[] = [
  {
    id: 'edu-1',
    title: 'Managing High Blood Pressure: Essential Guidelines',
    titleBn: 'উচ্চ রক্তচাপ নিয়ন্ত্রণ: কিছু অত্যন্ত জরুরি পরামর্শ',
    category: 'Heart Health',
    duration: '4:15',
    type: 'video',
    videoUrl: 'https://www.w3schools.com/html/mov_bbb.mp4', // Safe mock video link
    contentBn: `উচ্চ রক্তচাপ বা হাইপারটেনশন একটি নীরব ঘাতক। এটি নিয়ন্ত্রণে কিছু পরামর্শ মেনে চলা আবশ্যক:
১. খাবারে লবণের পরিমাণ সীমিত করুন (দৈনিক ৫ গ্রামের কম)।
২. প্রতিদিন কমপক্ষে ৩০ মিনিট মাঝারি মাত্রার শারীরিক পরিশ্রম করুন, যেমন দ্রুত হাঁটা।
৩. তৈলাক্ত ও অতিরিক্ত চর্বিযুক্ত খাবার এড়িয়ে চলুন।
৪. নিয়মিত চিকিৎসকের পরামর্শে রক্তচাপ পরিমাপ করুন এবং ওষুধ সেবন করুন।
৫. ধূমপান ও অ্যালকোহল বর্জন করুন এবং মানসিক চাপ কমান।`,
    summary: 'Essential steps to control hypertension including dietary adjustments, daily walk, and regular checkups.',
    summaryBn: 'খাদ্যাভ্যাস পরিবর্তন, নিয়মিত হাঁটাচলা এবং রক্তচাপ পরিমাপের মাধ্যমে উচ্চ রক্তচাপ নিয়ন্ত্রণে রাখার সেরা উপায়।',
    author: 'Prof. Dr. M. A. Rashid',
    authorDesignation: 'Chief Consultant, Cardiology'
  },
  {
    id: 'edu-2',
    title: 'Understanding Diabetes and Sugar Monitoring',
    titleBn: 'ডায়াবেটিস নিয়ন্ত্রণ এবং নিয়মিত সুগার পরীক্ষার গুরুত্ব',
    category: 'Diabetes Care',
    duration: '5:30',
    type: 'audio',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', // Safe mock audio link
    contentBn: `ডায়াবেটিস আজীবনের রোগ হলেও একে পুরোপুরি নিয়ন্ত্রণে রাখা সম্ভব:
১. আপনার রক্তে শর্করার (গ্লুকোজ) পরিমাণ নিয়মিত মাপুন এবং লগে লিখে রাখুন।
২. মিষ্টি, সফট ড্রিংকস এবং পরিশোধিত ময়দা জাতীয় খাবার সম্পূর্ণ পরিহার করার চেষ্টা করুন।
৩. আঁশযুক্ত খাবার যেমন লাল চালের ভাত, লাল আটার রুটি ও শাকসবজি বেশি খান।
৪. সুগার বেড়ে গেলে বা অত্যন্ত কমে গেলে (হাইপোগ্লাইসেমিয়া) করণীয় সম্পর্কে স্পষ্ট ধারণা রাখুন।
৫. ইনসুলিন বা মুখের ওষুধ কখনোই চিকিৎসকের অনুমতি ছাড়া বন্ধ করবেন না।`,
    summary: 'A comprehensive audio guide on blood sugar tracking, diabetic food choices, and emergency hypoglycemia actions.',
    summaryBn: 'রক্তের গ্লুকোজ পরিমাপ, সঠিক খাবার নির্বাচন এবং গ্লুকোজ কমে গেলে করণীয় সম্পর্কে অডিও নির্দেশনা।',
    author: 'Dr. Syed Atiqul Haq',
    authorDesignation: 'Associate Professor, Endocrinology'
  },
  {
    id: 'edu-3',
    title: 'Prenatal Care in the First Trimester',
    titleBn: 'গর্ভধারণের প্রথম তিন মাসের বিশেষ যত্ন ও সতর্কতা',
    category: 'Maternal Health',
    duration: '10 min read',
    type: 'article',
    contentBn: `গর্ভধারণের প্রথম ৩ মাস বা প্রথম ট্রাইমেস্টার অত্যন্ত গুরুত্বপূর্ণ ও সংবেদনশীল সময়:
১. **ফলিক অ্যাসিড:** গর্ভধারণ জানার সাথে সাথেই চিকিৎসকের পরামর্শে ফলিক অ্যাসিড খাওয়া শুরু করতে হবে, যা শিশুর জন্মগত ত্রুটি রোধ করে।
২. **পুষ্টিকর খাবার:** বমি বমি ভাব বা খাবারে অরুচি হলেও অল্প অল্প করে বারবার পুষ্টিকর খাবার খেতে হবে। প্রচুর পানি ও তাজা ফলের রস পান করুন।
৩. **ওষুধ গ্রহণে সতর্কতা:** যেকোনো ধরনের ওষুধ, এমনকি সাধারণ জ্বরের ওষুধও চিকিৎসকের পরামর্শ ছাড়া সেবন করা সম্পূর্ণ নিষেধ।
৪. **বিশ্রাম:** ভারী কাজ এড়িয়ে চলুন এবং দৈনিক অন্তত ৮ ঘণ্টা পর্যাপ্ত ঘুম নিশ্চিত করুন।
৫. **জরুরি লক্ষণ:** সামান্য রক্তপাত, তীব্র পেট ব্যথা বা অনবরত বমি হলে সাথে সাথে হাসপাতালে যোগাযোগ করুন।`,
    summary: 'Critical maternal precautions during the first 12 weeks, folic acid supplementation, and warning signs.',
    summaryBn: 'গর্ভধারণের প্রথম ১২ সপ্তাহের প্রসূতি মায়ের খাবার, প্রয়োজনীয় ভিটামিন এবং যেকোনো জরুরি বিপদ সংকেতের বিবরণ।',
    author: 'Dr. Tasnim Ara',
    authorDesignation: 'Senior Consultant, Obstetrics'
  },
  {
    id: 'edu-4',
    title: 'Healthy Nutrition for Child Growth',
    titleBn: 'শিশুর সঠিক শারীরিক ও মানসিক বিকাশে আদর্শ পুষ্টি',
    category: 'Nutrition',
    duration: '3:45',
    type: 'video',
    videoUrl: 'https://www.w3schools.com/html/movie.mp4', // Safe mock video link
    contentBn: `শিশুর সঠিক বৃদ্ধিতে সুষম খাদ্যের ভূমিকা অপরিসীম:
১. জন্মের প্রথম ৬ মাস শুধুমাত্র মায়ের বুকের দুধই শিশুর জন্য যথেষ্ট। এই সময়ে অতিরিক্ত পানি দেওয়ারও প্রয়োজন নেই।
২. ৬ মাস পূর্ণ হলে ঘরের তৈরি পুষ্টিকর খিচুড়ি ও নরম ফল দিয়ে সম্পূরক খাবার শুরু করতে হবে।
৩. খাবারে ডিম, ডাল, মুরগির মাংস এবং রঙিন শাকসবজি রাখুন যা প্রোটিন ও ভিটামিনের উৎস।
৪. শিশুকে বাইরের চিপস, চকলেট, প্যাকেটজাত জুস এবং প্রিজারভেটিভ দেওয়া খাবার দেওয়া থেকে বিরত থাকুন।
৫. শিশুর বৃদ্ধি স্বাভাবিক কিনা তা নিয়মিত ওজনের চার্ট দেখে নিশ্চিত হোন।`,
    summary: 'Infant feeding guidelines from breastmilk to complementary solid foods, high protein nutrition, and avoidance of processed foods.',
    summaryBn: '৬ মাস পর্যন্ত মায়ের দুধ এবং পরবর্তী সময়ে সুষম পুষ্টিকর পরিপূরক খাবারের মাধ্যমে শিশুর বিকাশ নিশ্চিতকরণ।',
    author: 'Dr. Sabrina Yesmin',
    authorDesignation: 'Consultant Pediatrician'
  }
];

export const initialEhrRecords: EhrRecord[] = [
  {
    id: 'rec-1',
    date: '2026-06-15',
    type: 'Checkup Summary',
    title: 'Routine Cardiometabolic Assessment',
    doctorName: 'Prof. Dr. M. A. Rashid',
    notes: 'Patient shows stable cardiovascular activity. Blood pressure is under control with daily Amlodipine 5mg. Instructed to maintain low sodium diet and 30-min morning brisk walks.',
    metrics: {
      bpSystolic: 124,
      bpDiastolic: 82,
      glucose: 5.8,
      heartRate: 72,
      weight: 76
    }
  },
  {
    id: 'rec-2',
    date: '2026-05-10',
    type: 'Checkup Summary',
    title: 'Quarterly Diabetic Evaluation',
    doctorName: 'Dr. Syed Atiqul Haq',
    notes: 'HbA1c level is stable at 6.4%. Slight elevated fasting sugar. Dose of Metformin adjusted to twice daily. Advised carbohydrate restrictions.',
    metrics: {
      bpSystolic: 130,
      bpDiastolic: 85,
      glucose: 6.9,
      heartRate: 78,
      weight: 77
    }
  },
  {
    id: 'rec-3',
    date: '2026-04-05',
    type: 'Checkup Summary',
    title: 'General Wellness Physical',
    doctorName: 'Dr. Syed Atiqul Haq',
    notes: 'Initial evaluation of patient metrics. High sodium diet indicated. Need to record daily blood pressure for 7 days to establish baseline.',
    metrics: {
      bpSystolic: 138,
      bpDiastolic: 91,
      glucose: 7.2,
      heartRate: 81,
      weight: 78
    }
  }
];

export const initialAppointments: Appointment[] = [
  {
    id: 'apt-1',
    doctorId: 'doc-1',
    doctorName: 'Prof. Dr. M. A. Rashid',
    doctorSpecialty: 'Cardiology',
    date: '2026-07-10',
    timeSlot: '04:00 PM',
    patientName: 'Minhajul',
    patientPhone: '+8801700112233',
    status: 'upcoming',
    symptoms: 'Mild chest tightness during heavy stair climbing.'
  },
  {
    id: 'apt-2',
    doctorId: 'doc-3',
    doctorName: 'Dr. Syed Atiqul Haq',
    doctorSpecialty: 'Endocrinology (Diabetes)',
    date: '2026-07-14',
    timeSlot: '11:00 AM',
    patientName: 'Minhajul',
    patientPhone: '+8801700112233',
    status: 'upcoming',
    symptoms: 'Routine checkup for sugar levels and metformin refills.'
  }
];
