export interface Doctor {
  slug: string;
  name: string;
  title: string;
  category: 'Cardiology' | 'Internal Medicine' | 'General Practice' | 'Dental' | 'Unani' | 'Homoeopathy';
  image: string;
  qualifications: string;
  qualification: string;
  experience: string;
  languages: string[];
  bio: string;
  overview: string;
  expertise: string[];
  schedule: string;
}

export const doctors: Doctor[] = [
  {
    slug: 'dr-aboobacker-nair-kunnil',
    name: 'Dr. Aboobacker Nair Kunnil',
    title: 'Consultant Cardiologist',
    category: 'Cardiology',
    image: '/Aboobacker.jpeg',
    qualifications: 'MBBS, MRCP (Dublin, Ireland)',
    qualification: 'MBBS, MRCP (Dublin, Ireland)',
    experience: '54 Years of Experience',
    languages: ['English', 'Malayalam', 'Tamil', 'Hindi', 'Arabic'],
    bio: 'Over five decades in cardiology with full in-house diagnostic testing for heart health.',
    overview:
      'With over five decades in cardiology, Dr. Aboobacker brings deep expertise in heart care. He assesses and manages a wide range of heart conditions, with full diagnostic tests available in-house.',
    expertise: [
      'Cardiology consultation',
      'Chest pain & palpitations',
      'Blood pressure & cholesterol',
      'Heart failure & valve disease',
      'Preventive cardiology',
      'ECG · ECHO · TMT · Holter monitoring',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
  {
    slug: 'dr-sheharban-kochuveettil',
    name: 'Dr. Sheharban Kochuveettil',
    title: 'Specialist – Internal Medicine',
    category: 'Internal Medicine',
    image: '/Sheharban.jpeg',
    qualifications: 'MBBS, DNB',
    qualification: 'MBBS, DNB',
    experience: '11 Years of Experience',
    languages: ['English', 'Malayalam', 'Tamil', 'Hindi'],
    bio: 'Adult internal medicine with a strong focus on diabetes, metabolic health, and follow-ups.',
    overview:
      'Dr. Sheharban specialises in diagnosing and managing adult health conditions, with a strong focus on diabetes and metabolic health. She helps patients stay on track with regular follow-ups and lifestyle advice.',
    expertise: [
      'Diabetes care & follow-up',
      'Blood pressure & cholesterol',
      'Thyroid disorders',
      'Asthma & respiratory care',
      'Digestive & infectious diseases',
      'Heart risk assessment',
      'Preventive health checks',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
  {
    slug: 'dr-boomiga-cholan',
    name: 'Dr. Boomiga Cholan',
    title: 'General Practitioner',
    category: 'General Practice',
    image: '/Boomiga.jpeg',
    qualifications: 'MBBS',
    qualification: 'MBBS',
    experience: '4 Years of Experience',
    languages: ['English', 'Malayalam', 'Tamil', 'Hindi'],
    bio: 'First point of care for acute illnesses, chronic conditions, minor procedures, and ECG.',
    overview:
      'Dr. Boomiga is your first point of care for everyday health concerns. She treats sudden illnesses like fever and flu, and helps patients manage long-term conditions such as diabetes, high blood pressure and asthma.',
    expertise: [
      'Acute illness care',
      'Chronic disease management',
      'Wound care & suturing',
      'Skin conditions',
      'ECG',
      'IV fluids & injections',
      'Nebulization',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
  {
    slug: 'dr-juneem-kassim',
    name: 'Dr. Juneem Kassim',
    title: 'General Dentist',
    category: 'Dental',
    image: '/Juneem.jpeg',
    qualifications: 'BDS, MDS (Oral & Maxillofacial Pathology)',
    qualification: 'BDS, MDS (Oral & Maxillofacial Pathology)',
    experience: '13 Years of Experience',
    languages: ['English', 'Malayalam', 'Tamil', 'Hindi'],
    bio: 'General dentistry paired with specialist oral & maxillofacial pathology care.',
    overview:
      'Dr. Juneem combines general dentistry with specialist training in oral pathology. Alongside routine dental care, he examines and manages mouth ulcers, patches and other oral lesions.',
    expertise: [
      'Dental check-ups',
      'Fillings & restorations',
      'Scaling & gum care',
      'Tooth pain relief',
      'Extractions',
      'Oral lesion evaluation',
      'Minor oral biopsy',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
  {
    slug: 'dr-ibrahim-amjad-abuji',
    name: 'Dr. Ibrahim Amjad Abuji',
    title: 'General Dentist',
    category: 'Dental',
    image: '/Ibrahim.jpeg',
    qualifications: 'BDS, MDS (Orthodontics)',
    qualification: 'BDS, MDS (Orthodontics)',
    experience: '7 Years of Experience',
    languages: ['English', 'Marathi', 'Hindi'],
    bio: 'General dental care with orthodontic training in braces, aligners, and bite alignment.',
    overview:
      'Dr. Ibrahim provides general dental care with specialist training in orthodontics. From braces to clear aligners, he helps patients of all ages get straighter teeth and a healthier bite.',
    expertise: [
      'Dental check-ups',
      'Fixed braces',
      'Clear aligners',
      'Removable appliances & retainers',
      'Crowding & spacing correction',
      'Bite assessment',
      'Early orthodontic care',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
  {
    slug: 'dr-amna-lateef',
    name: 'Dr. Amna Lateef',
    title: 'General Dentist',
    category: 'Dental',
    image: '/Dr_Amna.jpeg',
    qualifications: 'BDS',
    qualification: 'BDS',
    experience: '4+ Years of Experience',
    languages: ['English', 'Hindi', 'Urdu (fluent)', 'Arabic (basic)'],
    bio: 'Gentle preventive, restorative, root canal, crown, whitening, and denture care.',
    overview:
      'Dr. Amna offers complete dental care, from routine cleaning and fillings to root canals, crowns and smile makeovers, in a gentle and friendly way.',
    expertise: [
      'General & preventive dentistry',
      'Root canal & re-treatment',
      'Crowns & bridges',
      'Teeth whitening',
      'Scaling, polishing & gum care',
      'Extractions',
      'Dentures',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
  {
    slug: 'dr-syed-hussaini',
    name: 'Dr. Syed Hussaini',
    title: 'Unani Practitioner',
    category: 'Unani',
    image: '/Hussaini.jpeg',
    qualifications: 'BUMS',
    qualification: 'BUMS',
    experience: '40 Years of Experience',
    languages: ['English', 'Hindi', 'Telugu'],
    bio: 'Four decades of Unani medicine including clinical Hijama (cupping therapy).',
    overview:
      'With 40 years of experience in Unani medicine, Dr. Syed Hussaini offers traditional care for overall health and wellness, including Hijama (cupping therapy), done in a clean, clinical setting.',
    expertise: [
      'Unani consultation',
      'Hijama / Cupping therapy',
      'Joint & muscle complaints',
      'Digestive & respiratory complaints',
      'Diet & lifestyle guidance',
      'Wellness counselling',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
  {
    slug: 'dr-najla-rahmathullah',
    name: 'Dr. Najla Rahmathullah',
    title: 'Homeopathy Practitioner',
    category: 'Homoeopathy',
    image: '/Dr_Najla.jpeg',
    qualifications: 'BHMS',
    qualification: 'BHMS',
    experience: '7 Years of Experience',
    languages: ['English', 'Malayalam', 'Hindi'],
    bio: 'Individualised homeopathic care for allergies, skin, digestion, respiratory, and women’s health.',
    overview:
      "Dr. Najla offers personalised homeopathic care, taking time to understand each patient as a whole. She supports patients with allergies, skin, digestive and respiratory complaints, and with women's health.",
    expertise: [
      'Homeopathic consultation',
      'Allergies',
      'Skin complaints',
      'Digestive & respiratory complaints',
      'Hair loss',
      "Women's health & wellness",
      'Lifestyle counselling',
    ],
    schedule: 'Sat–Thu · Confirm shift with reception',
  },
];

export const doctorCategories = [
  { id: 'all', label: 'All Doctors' },
  { id: 'Cardiology', label: 'Cardiology' },
  { id: 'Internal Medicine', label: 'Internal Medicine' },
  { id: 'General Practice', label: 'General Practice' },
  { id: 'Dental', label: 'Dental' },
  { id: 'Unani', label: 'Unani' },
  { id: 'Homoeopathy', label: 'Homoeopathy' },
];

export function getDoctorBySlug(slug: string): Doctor | undefined {
  return doctors.find((doc) => doc.slug === slug);
}