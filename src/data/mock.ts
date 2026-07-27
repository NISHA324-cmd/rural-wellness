// Demo data for RuralCare. Frontend-only — no backend integrations.

export const stats = [
  { label: "Villages served", value: "1,240+" },
  { label: "Verified doctors", value: "380" },
  { label: "Consultations", value: "56,900" },
  { label: "Avg. response", value: "4 min" },
];

export const doctors = [
  {
    id: "d1",
    name: "Dr. Ananya Rao",
    specialty: "General Physician",
    languages: ["English", "Kannada"],
    experience: 12,
    rating: 4.8,
    fee: 199,
    available: "Today, 4:00 PM",
  },
  {
    id: "d2",
    name: "Dr. Vikram Shetty",
    specialty: "Cardiology",
    languages: ["English", "Hindi"],
    experience: 18,
    rating: 4.9,
    fee: 499,
    available: "Tomorrow, 10:30 AM",
  },
  {
    id: "d3",
    name: "Dr. Meera Kulkarni",
    specialty: "Gynecology",
    languages: ["Kannada", "Hindi"],
    experience: 9,
    rating: 4.7,
    fee: 299,
    available: "Today, 6:15 PM",
  },
  {
    id: "d4",
    name: "Dr. Rakesh Patil",
    specialty: "Pediatrics",
    languages: ["English", "Kannada", "Hindi"],
    experience: 14,
    rating: 4.8,
    fee: 249,
    available: "Today, 7:00 PM",
  },
  {
    id: "d5",
    name: "Dr. Sunita Deshpande",
    specialty: "Dermatology",
    languages: ["English", "Hindi"],
    experience: 7,
    rating: 4.6,
    fee: 349,
    available: "Tomorrow, 9:00 AM",
  },
  {
    id: "d6",
    name: "Dr. Imran Sheikh",
    specialty: "General Physician",
    languages: ["English", "Hindi"],
    experience: 11,
    rating: 4.7,
    fee: 199,
    available: "Today, 8:30 PM",
  },
];

export const specialties = [
  "All",
  "General Physician",
  "Cardiology",
  "Gynecology",
  "Pediatrics",
  "Dermatology",
];

export const appointmentHistory = [
  {
    id: "a1",
    doctor: "Dr. Ananya Rao",
    specialty: "General Physician",
    date: "12 Jun 2026",
    mode: "Video consult",
    status: "Completed",
  },
  {
    id: "a2",
    doctor: "Dr. Rakesh Patil",
    specialty: "Pediatrics",
    date: "28 May 2026",
    mode: "Voice call",
    status: "Completed",
  },
  {
    id: "a3",
    doctor: "Dr. Vikram Shetty",
    specialty: "Cardiology",
    date: "02 Aug 2026",
    mode: "Video consult",
    status: "Upcoming",
  },
];

export const emergencyContacts = [
  { name: "National Ambulance", number: "108", note: "Free 24x7 ambulance" },
  { name: "Emergency Helpline", number: "112", note: "Police / fire / medical" },
  { name: "Women Helpline", number: "1091", note: "24x7 support" },
  { name: "Child Helpline", number: "1098", note: "Child protection" },
  { name: "Blood Helpline", number: "104", note: "Health advice & blood info" },
  { name: "Village Health Worker", number: "+91 98450 12345", note: "ASHA worker, Hosahalli" },
];

export const hospitals = [
  {
    name: "Hosahalli Primary Health Centre",
    distance: "2.4 km",
    type: "PHC",
    beds: 12,
    phone: "080-2222-1111",
  },
  {
    name: "Taluk Government Hospital",
    distance: "9.1 km",
    type: "Government",
    beds: 80,
    phone: "080-2222-3344",
  },
  {
    name: "Sanjeevini Multispeciality",
    distance: "14.6 km",
    type: "Private",
    beds: 150,
    phone: "080-4455-6677",
  },
  {
    name: "District Trauma Centre",
    distance: "21.0 km",
    type: "Trauma",
    beds: 60,
    phone: "080-7788-9900",
  },
];

export const firstAidTips = [
  {
    title: "Severe bleeding",
    steps: "Press firmly with a clean cloth, raise the limb, do not remove soaked cloth.",
  },
  {
    title: "Burns",
    steps: "Cool under running water for 20 minutes. Never apply oil, ice or toothpaste.",
  },
  {
    title: "Snake bite",
    steps: "Keep the person still, immobilise the limb below heart level, reach a hospital fast.",
  },
  {
    title: "Heat stroke",
    steps: "Move to shade, loosen clothing, sponge with cool water, sip ORS if conscious.",
  },
];

export const bloodBanks = [
  { name: "District Blood Bank", stock: { A: 12, B: 8, O: 4, AB: 3 }, phone: "080-2233-4455" },
  { name: "Red Cross Centre", stock: { A: 6, B: 10, O: 9, AB: 2 }, phone: "080-6677-8899" },
];

export const healthMetrics = [
  {
    key: "heart",
    label: "Heart Rate",
    value: 78,
    unit: "bpm",
    range: "60–100",
    status: "Normal" as const,
    percent: 62,
  },
  {
    key: "bp",
    label: "Blood Pressure",
    value: "128/84",
    unit: "mmHg",
    range: "<120/80",
    status: "Watch" as const,
    percent: 74,
  },
  {
    key: "temp",
    label: "Body Temperature",
    value: 98.4,
    unit: "°F",
    range: "97–99",
    status: "Normal" as const,
    percent: 55,
  },
  {
    key: "spo2",
    label: "SpO₂",
    value: 97,
    unit: "%",
    range: "95–100",
    status: "Normal" as const,
    percent: 97,
  },
  {
    key: "glucose",
    label: "Blood Glucose",
    value: 142,
    unit: "mg/dL",
    range: "70–140 (post meal)",
    status: "High" as const,
    percent: 82,
  },
  {
    key: "bmi",
    label: "BMI",
    value: 26.4,
    unit: "kg/m²",
    range: "18.5–24.9",
    status: "Watch" as const,
    percent: 68,
  },
];

export const trendData = [
  { day: "Mon", heart: 76, glucose: 132, spo2: 97 },
  { day: "Tue", heart: 80, glucose: 145, spo2: 96 },
  { day: "Wed", heart: 74, glucose: 128, spo2: 98 },
  { day: "Thu", heart: 82, glucose: 150, spo2: 97 },
  { day: "Fri", heart: 79, glucose: 138, spo2: 98 },
  { day: "Sat", heart: 77, glucose: 142, spo2: 97 },
  { day: "Sun", heart: 78, glucose: 140, spo2: 98 },
];

export const recommendations = [
  "Walk 30 minutes daily to bring blood pressure closer to the healthy range.",
  "Reduce refined sugar and white rice portions; prefer millets and pulses.",
  "Repeat a fasting glucose test at the nearest PHC within two weeks.",
  "Drink 3 litres of water a day, especially during field work hours.",
];

export type HealthRecord = {
  id: string;
  title: string;
  category: "Consultation" | "Prescription" | "Lab Report" | "Vaccination";
  date: string;
  doctor: string;
  summary: string;
};

export const healthRecords: HealthRecord[] = [
  {
    id: "r1",
    title: "Fever & body ache consultation",
    category: "Consultation",
    date: "12 Jun 2026",
    doctor: "Dr. Ananya Rao",
    summary: "Viral fever suspected. Advised rest, fluids and paracetamol.",
  },
  {
    id: "r2",
    title: "Paracetamol 650mg + ORS",
    category: "Prescription",
    date: "12 Jun 2026",
    doctor: "Dr. Ananya Rao",
    summary: "Twice a day for 3 days after food.",
  },
  {
    id: "r3",
    title: "Complete Blood Count",
    category: "Lab Report",
    date: "14 Jun 2026",
    doctor: "Taluk Govt Lab",
    summary: "Haemoglobin 12.1 g/dL, WBC normal, platelets normal.",
  },
  {
    id: "r4",
    title: "HbA1c test",
    category: "Lab Report",
    date: "20 Jun 2026",
    doctor: "Sanjeevini Diagnostics",
    summary: "HbA1c 6.4% — pre-diabetic range, lifestyle change advised.",
  },
  {
    id: "r5",
    title: "Tetanus booster (Td)",
    category: "Vaccination",
    date: "05 Mar 2026",
    doctor: "Hosahalli PHC",
    summary: "Next booster due Mar 2036.",
  },
  {
    id: "r6",
    title: "Influenza vaccine",
    category: "Vaccination",
    date: "18 Oct 2025",
    doctor: "Hosahalli PHC",
    summary: "Annual seasonal flu shot administered.",
  },
  {
    id: "r7",
    title: "Metformin 500mg",
    category: "Prescription",
    date: "21 Jun 2026",
    doctor: "Dr. Vikram Shetty",
    summary: "Once daily after dinner for 60 days.",
  },
  {
    id: "r8",
    title: "Cardiology follow-up",
    category: "Consultation",
    date: "02 Aug 2026",
    doctor: "Dr. Vikram Shetty",
    summary: "Blood pressure review, ECG recommended.",
  },
];

export const schemes = [
  {
    name: "Ayushman Bharat",
    tagline: "Comprehensive primary care through Health & Wellness Centres",
    description:
      "Transforms sub-centres and PHCs into Health and Wellness Centres delivering free primary care, screening and medicines close to the village.",
    benefits: [
      "Free screening for BP, diabetes and cancers",
      "Essential medicines and diagnostics at no cost",
      "Teleconsultation with district specialists",
    ],
    eligibility: "Open to all residents in the catchment area of a Health & Wellness Centre.",
  },
  {
    name: "PM Jan Arogya Yojana",
    tagline: "₹5 lakh health cover per family per year",
    description:
      "Cashless secondary and tertiary hospital treatment at empanelled public and private hospitals across India.",
    benefits: [
      "₹5,00,000 cover per family per year",
      "Cashless & paperless treatment",
      "Covers pre and post hospitalisation costs",
    ],
    eligibility: "Families identified under SECC deprivation criteria; check with your PHC.",
  },
  {
    name: "Jan Aushadhi",
    tagline: "Quality generic medicines at 50–90% lower price",
    description:
      "Pradhan Mantri Bhartiya Janaushadhi Kendras sell WHO-GMP certified generic medicines and surgical items at affordable rates.",
    benefits: [
      "Generic medicines at a fraction of brand cost",
      "1,800+ medicines and 285 surgical items",
      "Kendras in most taluk headquarters",
    ],
    eligibility: "Open to every citizen — no registration needed.",
  },
  {
    name: "National Health Mission",
    tagline: "Strengthening rural health systems",
    description:
      "Supports ASHA workers, mobile medical units, maternal and child health programmes and free ambulance services in rural districts.",
    benefits: [
      "Free 108 ambulance service",
      "Janani Suraksha Yojana maternity support",
      "ASHA worker at every village",
    ],
    eligibility: "Rural residents; maternity benefits target pregnant women and new mothers.",
  },
];

export const educationCategories = [
  {
    name: "Nutrition",
    tip: "Fill half your plate with vegetables and pulses at every meal.",
    articles: [
      "Affordable protein sources for farming families",
      "Reading the salt and sugar on packaged food",
      "Millets: the low-cost superfood in your field",
    ],
  },
  {
    name: "Child Care",
    tip: "Exclusive breastfeeding for the first 6 months protects against infection.",
    articles: [
      "Growth milestones from 0 to 5 years",
      "Managing diarrhoea at home with ORS and zinc",
      "When a child's fever needs a doctor",
    ],
  },
  {
    name: "Maternal Care",
    tip: "Attend all four antenatal check-ups at your nearest PHC.",
    articles: [
      "Iron and folic acid: why they matter",
      "Danger signs during pregnancy",
      "Planning a safe institutional delivery",
    ],
  },
  {
    name: "Diabetes",
    tip: "Check fasting sugar every 3 months if you are above 40.",
    articles: [
      "Everyday food swaps that lower blood sugar",
      "Caring for your feet with diabetes",
      "Understanding your HbA1c number",
    ],
  },
  {
    name: "Mental Health",
    tip: "Talking to someone you trust is the first step, not the last.",
    articles: [
      "Recognising depression in rural households",
      "Simple breathing routines for stress",
      "Helping a family member with alcohol dependence",
    ],
  },
  {
    name: "Vaccination",
    tip: "Keep the immunisation card safe — it is your child's health record.",
    articles: [
      "The national immunisation schedule explained",
      "Myths about vaccines, answered",
      "Adult vaccines you may be missing",
    ],
  },
];

export const profile = {
  name: "Lakshmi Gowda",
  age: 42,
  gender: "Female",
  bloodGroup: "O+",
  village: "Hosahalli, Tumakuru District, Karnataka",
  phone: "+91 98450 67890",
  email: "lakshmi.gowda@example.com",
  abhaId: "12-3456-7890-1234",
  medicalHistory: [
    "Type 2 diabetes (diagnosed 2023)",
    "Hypertension — on medication",
    "Allergic to sulfa drugs",
    "Appendectomy in 2015",
  ],
  emergencyContacts: [
    { name: "Ramesh Gowda", relation: "Husband", phone: "+91 98450 11223" },
    { name: "Divya Gowda", relation: "Daughter", phone: "+91 98450 44556" },
  ],
};

export const assistantSuggestions = [
  "What should I do for a mild fever?",
  "How can I lower my blood sugar naturally?",
  "What are the danger signs in pregnancy?",
  "Which government scheme covers hospital bills?",
];

export const assistantReplies: Record<string, string> = {
  "What should I do for a mild fever?":
    "Rest, drink plenty of fluids and monitor your temperature every 4 hours. Paracetamol can help if advised earlier by a doctor. See a doctor if the fever crosses 102°F, lasts more than 3 days, or comes with breathlessness, rash or confusion.",
  "How can I lower my blood sugar naturally?":
    "Walk briskly for 30 minutes daily, switch white rice for millets or whole grains, add pulses and vegetables to every meal, avoid sugary drinks, and sleep 7–8 hours. Track fasting sugar weekly and share the readings with your doctor.",
  "What are the danger signs in pregnancy?":
    "Reach a health centre immediately for heavy bleeding, severe headache with blurred vision, high fever, severe abdominal pain, reduced baby movement, or swelling of face and hands. Otherwise attend all four antenatal check-ups.",
  "Which government scheme covers hospital bills?":
    "PM Jan Arogya Yojana provides ₹5 lakh cashless hospital cover per family each year at empanelled hospitals. Carry your ration card and Aadhaar to the hospital's Ayushman help desk to check eligibility.",
};

export const languages = [
  { code: "en", label: "English", sample: "Welcome to RuralCare" },
  { code: "kn", label: "ಕನ್ನಡ (Kannada)", sample: "ರೂರಲ್‌ಕೇರ್‌ಗೆ ಸ್ವಾಗತ" },
  { code: "hi", label: "हिन्दी (Hindi)", sample: "रूरलकेयर में आपका स्वागत है" },
];
