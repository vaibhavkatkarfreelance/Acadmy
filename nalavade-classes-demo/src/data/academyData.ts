export type NoticeCategory = "Admissions" | "New Batch" | "Exam Alert" | "Result" | "Event";

export interface NoticeItem {
  id: string;
  title: string;
  category: NoticeCategory;
  date: string;
  summary: string;
  badge?: string;
  isUrgent?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export interface CourseItem {
  id: string;
  name: string;
  shortTag: string;
  target: string;
  duration: string;
  batchMode: string;
  highlights: string[];
  color: "blue" | "orange" | "gold";
  nextBatch: string;
  seatsLeft: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Campus" | "Felicitation" | "Workshops" | "Student Life";
  image: string;
  caption: string;
  year: string;
}

export interface ResourcePdf {
  id: string;
  title: string;
  subject: "Physics" | "Chemistry" | "Mathematics" | "Biology" | "Foundation";
  batch: string;
  pages: number;
  size: string;
  updatedAt: string;
  description: string;
  fileUrl: string;
  tag: string;
}

export interface VideoTutorial {
  id: string;
  title: string;
  subject: "Physics" | "Chemistry" | "Mathematics" | "Biology" | "Foundation";
  faculty: string;
  duration: string;
  chapter: string;
  thumbnail: string;
  embedUrl: string;
  description: string;
  source?: string;
}

export const ACADEMY_INFO = {
  name: "Nalavade Classes",
  tagline: "Creates Curiosity to Learn",
  since: "1990",
  yearsLegacy: "35+",
  city: "Satara, Maharashtra",
  address: "Prabhukunj 24, Deshmukh Colony, Opposite Civil Hospital, Sadar Bazar, Satara - 415001, Maharashtra",
  phones: ["+91 77097 99996", "+91 99233 89996"],
  email: "nalavadeclasses@gmail.com",
  hours: "Mon – Sat: 7:30 AM – 8:00 PM | Sun: 9:00 AM – 1:00 PM",
  website: "https://www.nalavadeclasses.in",
  mapEmbedUrl:
    "https://www.google.com/maps?q=Deshmukh%20Colony%2C%20Opposite%20Civil%20Hospital%2C%20Satara%20415001&output=embed",
};

export const KEY_STATS = [
  { label: "Years of Excellence", value: "35+", detail: "Trusted since 1990" },
  { label: "Students Mentored", value: "25,000+", detail: "Across Satara district" },
  { label: "Top Rank Selections", value: "1,800+", detail: "IIT, NIT, AIIMS & MBBS" },
  { label: "Expert Faculty", value: "40+", detail: "Dedicated subject mentors" },
];

export const NOTICES: NoticeItem[] = [
  {
    id: "n-1",
    title: "Admissions Open for 2027-28 Batch (IIT-JEE, NEET-UG & MHT-CET)",
    category: "Admissions",
    date: "28 Dec 2026",
    badge: "NEW",
    isUrgent: true,
    summary:
      "Early-bird registration is now open for Class 11 & 12 integrated and evening batches. Reserve your seat with a free counselling session.",
    ctaLabel: "Apply / Enquire",
    ctaHref: "/contact?course=IIT-JEE%20(Main%20%26%20Advanced)",
  },
  {
    id: "n-2",
    title: "Nalavade Talent Search & Scholarship Exam — 17 January 2027",
    category: "Exam Alert",
    date: "26 Dec 2026",
    badge: "SCHOLARSHIP",
    isUrgent: true,
    summary:
      "Students entering Class 8, 9, 10, 11 & 12 can win up to 100% tuition fee scholarship. Reporting time: 9:00 AM at Deshmukh Colony Campus.",
    ctaLabel: "Register Now",
    ctaHref: "/contact?topic=Scholarship%20Exam",
  },
  {
    id: "n-3",
    title: "New Foundation Batch Starting — Class 8, 9 & 10 (SSC & CBSE)",
    category: "New Batch",
    date: "22 Dec 2026",
    badge: "LIMITED SEATS",
    summary:
      "Build strong concepts in Mathematics & Science with weekly tests, doubt clinics, and board-focused revision notes. Only 12 seats left.",
    ctaLabel: "View Course",
    ctaHref: "/courses",
  },
  {
    id: "n-4",
    title: "Free Demo Lectures & Parent Orientation Seminar",
    category: "Event",
    date: "19 Dec 2026",
    summary:
      "Parents and students are invited this Sunday at 10:30 AM to experience our teaching methodology and meet senior faculty members.",
    ctaLabel: "Book Seat",
    ctaHref: "/contact?topic=Demo%20Lecture",
  },
  {
    id: "n-5",
    title: "Class 12 Board Prelim Test Series Schedule Published",
    category: "Exam Alert",
    date: "15 Dec 2026",
    summary:
      "Full-syllabus HSC & CBSE preliminary examinations begin from 4 January 2027. Logged-in students can view the timetable and read-only sample papers in the portal.",
    ctaLabel: "Student Portal",
    ctaHref: "/login",
  },
  {
    id: "n-6",
    title: "2026 Results Celebration: Record Selections in NEET & JEE",
    category: "Result",
    date: "10 Dec 2026",
    badge: "PROUD MOMENT",
    summary:
      "Congratulations to our toppers for outstanding scores in JEE Main, NEET-UG, MHT-CET (99+ percentile), and Class 10 Board examinations.",
    ctaLabel: "See Gallery",
    ctaHref: "/gallery",
  },
];

export const COURSES: CourseItem[] = [
  {
    id: "jee",
    name: "IIT-JEE (Main & Advanced)",
    shortTag: "ENGINEERING",
    target: "Class 11, 12 & Repeater",
    duration: "2 Years / 1 Year",
    batchMode: "Offline + Recorded Backup",
    color: "blue",
    nextBatch: "12 Jan 2027",
    seatsLeft: 9,
    highlights: [
      "Concept-first Physics, Chemistry & Mathematics",
      "Weekly JEE-pattern CBT & OMR mock tests",
      "Dedicated daily doubt-solving desk",
      "Printed module booklets & formula sheets",
    ],
  },
  {
    id: "neet",
    name: "NEET-UG Medical Coaching",
    shortTag: "MEDICAL",
    target: "Class 11, 12 & Repeater",
    duration: "2 Years / 1 Year",
    batchMode: "Offline + Smart Revision",
    color: "orange",
    nextBatch: "12 Jan 2027",
    seatsLeft: 7,
    highlights: [
      "Line-by-line NCERT Biology mastery",
      "High-yield Physics numericals for medical students",
      "Organic & Inorganic reaction workshops",
      "Regular parent progress report calls",
    ],
  },
  {
    id: "mhtcet",
    name: "MHT-CET Excellence Batch",
    shortTag: "STATE ENTRANCE",
    target: "Class 11 & 12 Science",
    duration: "2 Years / Crash Course",
    batchMode: "Offline Classroom",
    color: "gold",
    nextBatch: "18 Jan 2027",
    seatsLeft: 14,
    highlights: [
      "Speed & accuracy drills for 99+ percentile",
      "Maharashtra HSC Board + CET dual preparation",
      "Previous 15 years question bank solving",
      "Full-length simulated computer tests",
    ],
  },
  {
    id: "foundation",
    name: "Foundation (Class 5 to 10)",
    shortTag: "SSC & CBSE",
    target: "Class 5th to 10th",
    duration: "Annual Academic Program",
    batchMode: "Interactive Classroom",
    color: "blue",
    nextBatch: "20 Jan 2027",
    seatsLeft: 12,
    highlights: [
      "Strong base in Maths, Science & Logical Reasoning",
      "Olympiad, NTSE & Scholarship exam readiness",
      "Small batch size for individual attention",
      "Board exam writing practice & feedback",
    ],
  },
];

export const ACHIEVERS = [
  {
    name: "Aarav Deshmukh",
    exam: "JEE Main 2026",
    score: "99.48 %ile",
    note: "Admitted to COEP / NIT Surathkal",
  },
  {
    name: "Snehal Kulkarni",
    exam: "NEET-UG 2026",
    score: "668 / 720",
    note: "Government Medical College Seat",
  },
  {
    name: "Rohan Jadhav",
    exam: "MHT-CET 2026",
    score: "99.72 %ile",
    note: "State Merit Rank Top 150",
  },
  {
    name: "Tanvi Patwardhan",
    exam: "Class 10 SSC Board",
    score: "97.60%",
    note: "District Topper in Maths & Science",
  },
];

export const TESTIMONIALS = [
  {
    name: "Mrs. Sunita Shinde",
    role: "Parent of NEET Student",
    quote:
      "The personal attention and weekly updates from Nalavade Classes gave our family complete peace of mind. Teachers are approachable and genuinely care about every student.",
  },
  {
    name: "Pranav Mane",
    role: "JEE Aspirant, Batch 2025-26",
    quote:
      "Physics used to scare me before joining here. The step-by-step teaching and doubt sessions made problem solving enjoyable and boosted my percentile dramatically.",
  },
  {
    name: "Mr. Rajesh Joshi",
    role: "Parent of Class 10 Student",
    quote:
      "Since 1990 they have maintained discipline and strong fundamentals. My daughter improved both her confidence and board exam scores within one term.",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g-1",
    title: "Classroom Mentorship Session",
    category: "Campus",
    image: "/images/teachers.png",
    caption: "Experienced faculty guiding students with concept clarity and interactive Q&A.",
    year: "2026",
  },
  {
    id: "g-2",
    title: "Director's Guidance & Orientation",
    category: "Workshops",
    image: "/images/director.png",
    caption: "Annual orientation seminar helping students plan smart exam preparation strategies.",
    year: "2026",
  },
  {
    id: "g-3",
    title: "Why Students Love Learning Here",
    category: "Student Life",
    image: "/images/why.png",
    caption: "A positive, curiosity-driven environment designed for focused academic growth.",
    year: "2026",
  },
  {
    id: "g-4",
    title: "Focused Science Classroom",
    category: "Campus",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=80",
    caption: "Small, collaborative groups encouraging curiosity and peer problem-solving.",
    year: "2026",
  },
  {
    id: "g-5",
    title: "Toppers Felicitation Ceremony",
    category: "Felicitation",
    image: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=80",
    caption: "Celebrating outstanding board, MHT-CET, JEE, and NEET achievers with parents.",
    year: "2026",
  },
  {
    id: "g-6",
    title: "Guided Study & Test Practice",
    category: "Student Life",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=1000&q=80",
    caption: "Regular timed mock tests to build exam temperament and accuracy.",
    year: "2025",
  },
  {
    id: "g-7",
    title: "Interactive Doubt-Solving Lab",
    category: "Workshops",
    image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=80",
    caption: "One-on-one doubt clinics after every major chapter completion.",
    year: "2025",
  },
  {
    id: "g-8",
    title: "Student Success & Milestone Day",
    category: "Felicitation",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1000&q=80",
    caption: "Proud moments as our alumni step into top engineering and medical colleges.",
    year: "2025",
  },
];

export const STUDENT_RESOURCES: ResourcePdf[] = [
  {
    id: "pdf-1",
    title: "Kinematics & Laws of Motion — Formula Sheet",
    subject: "Physics",
    batch: "JEE 2026-27",
    pages: 1,
    size: "42 KB",
    updatedAt: "24 Dec 2026",
    description: "Quick revision formulas covering projectile motion, Newton's laws, friction, and solved practice prompts.",
    fileUrl: "/resources/jee-physics-kinematics-formula-sheet.pdf",
    tag: "Formula Sheet",
  },
  {
    id: "pdf-2",
    title: "Cell Cycle & Cell Division — Summary Notes",
    subject: "Biology",
    batch: "NEET 2026-27",
    pages: 1,
    size: "44 KB",
    updatedAt: "21 Dec 2026",
    description: "NCERT-aligned quick notes on Interphase, Mitosis, Meiosis I sub-stages, and high-frequency NEET pointers.",
    fileUrl: "/resources/neet-biology-cell-division-notes.pdf",
    tag: "NCERT Notes",
  },
  {
    id: "pdf-3",
    title: "Organic Chemistry — Named Reactions Cheat Sheet",
    subject: "Chemistry",
    batch: "MHT-CET 2026-27",
    pages: 1,
    size: "40 KB",
    updatedAt: "18 Dec 2026",
    description: "Must-know reactions including Wurtz, Sandmeyer, Kolbe, Aldol, Cannizzaro, and reagent identification tests.",
    fileUrl: "/resources/mhtcet-chemistry-organic-reactions.pdf",
    tag: "Cheat Sheet",
  },
  {
    id: "pdf-4",
    title: "Differential & Integral Calculus — Practice Set",
    subject: "Mathematics",
    batch: "JEE 2026-27",
    pages: 1,
    size: "39 KB",
    updatedAt: "14 Dec 2026",
    description: "Core standard derivatives, integration identities, and curated practice problems for Class 12 & JEE.",
    fileUrl: "/resources/jee-maths-calculus-practice-set.pdf",
    tag: "Practice Set",
  },
  {
    id: "pdf-5",
    title: "Class 10 Board Booster — Maths & Science Checklist",
    subject: "Foundation",
    batch: "Class 10 (SSC/CBSE)",
    pages: 1,
    size: "41 KB",
    updatedAt: "10 Dec 2026",
    description: "High-priority chapter list and weekly study plan template for SSC & CBSE board exam preparation.",
    fileUrl: "/resources/ssc-cbse-foundation-maths-science.pdf",
    tag: "Board Booster",
  },
];

export const VIDEO_TUTORIALS: VideoTutorial[] = [
  {
    id: "vid-1",
    title: "Kinematics in 1 Shot — Graphs & Equations",
    subject: "Physics",
    faculty: "Prof. S. Nalavade (Demo)",
    duration: "10:15",
    chapter: "Ch 2: Motion in a Straight Line",
    thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=800&q=80",
    embedUrl: "https://www.youtube.com/embed/ZM8ECpBuQYE",
    description: "Visual explanation of displacement, velocity-time graphs, and fast tricks to solve JEE & NEET numericals.",
    source: "Free Demo • CrashCourse Physics (YouTube)",
  },
  {
    id: "vid-2",
    title: "Limits & Derivatives — Concept Mastery",
    subject: "Mathematics",
    faculty: "Prof. R. Deshpande (Demo)",
    duration: "17:04",
    chapter: "Ch 1: Differential Calculus",
    thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80",
    embedUrl: "https://www.youtube.com/embed/WUvTyaaNkzM",
    description: "Understand the intuition behind limits and derivatives with clear geometric examples and exam problems.",
    source: "Free Demo • 3Blue1Brown (YouTube)",
  },
  {
    id: "vid-3",
    title: "Cell Structure & Mitosis Revision",
    subject: "Biology",
    faculty: "Dr. M. Kulkarni (Demo)",
    duration: "07:21",
    chapter: "Ch 10: Cell Cycle & Division",
    thumbnail: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80",
    embedUrl: "https://www.youtube.com/embed/URUJD5NEXC8",
    description: "Easy visual walkthrough of cell organelles, phases of mitosis, and common NEET MCQ traps.",
    source: "Free Demo • Nucleus Medical Media (YouTube)",
  },
  {
    id: "vid-4",
    title: "Organic Chemistry Basics — Atoms & Bonding",
    subject: "Chemistry",
    faculty: "Prof. A. Sawant (Demo)",
    duration: "10:12",
    chapter: "Ch 12: Organic Chemistry Fundamentals",
    thumbnail: "https://images.unsplash.com/photo-1532634993-15f421e42ec0?auto=format&fit=crop&w=800&q=80",
    embedUrl: "https://www.youtube.com/embed/FSyAehMdpyI",
    description: "Build confidence with atomic structure, carbon bonding, and core reaction mechanism logic.",
    source: "Free Demo • CrashCourse Chemistry (YouTube)",
  },
  {
    id: "vid-5",
    title: "Introduction to Trigonometry — Class 10 Foundation",
    subject: "Foundation",
    faculty: "Prof. P. Joshi (Demo)",
    duration: "09:42",
    chapter: "SSC/CBSE Ch 8: Trigonometry",
    thumbnail: "https://images.unsplash.com/photo-1596495578065-6e0763fa1178?auto=format&fit=crop&w=800&q=80",
    embedUrl: "https://www.youtube.com/embed/EEPuti59_9h",
    description: "Clear step-by-step introduction to sine, cosine, and tangent ratios for Class 9 & 10 board exams.",
    source: "Free Demo • Khan Academy India (YouTube)",
  },
  {
    id: "vid-6",
    title: "Newton's First Law of Motion — Force & Inertia",
    subject: "Physics",
    faculty: "Prof. S. Nalavade (Demo)",
    duration: "05:35",
    chapter: "Ch 5: Laws of Motion",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=800&q=80",
    embedUrl: "https://www.youtube.com/embed/rjkQcfw5fkM",
    description: "Concept demo explaining inertia, net force, and common JEE/MHT-CET conceptual questions.",
    source: "Free Demo • Khan Academy (YouTube)",
  },
  {
    id: "vid-7",
    title: "Quadratic Formula — Fast Solving Method",
    subject: "Mathematics",
    faculty: "Prof. R. Deshpande (Demo)",
    duration: "10:15",
    chapter: "Algebra: Quadratic Equations",
    thumbnail: "https://images.unsplash.com/photo-1635372722656-389f87a941b7?auto=format&fit=crop&w=800&q=80",
    embedUrl: "https://www.youtube.com/embed/i7idZfS8t8w",
    description: "Master solving quadratic equations quickly and accurately with worked examples for boards and entrance exams.",
    source: "Free Demo • Khan Academy (YouTube)",
  },
];

export const DEMO_STUDENT = {
  id: "NC2027-014",
  email: "student@nalavadeclasses.in",
  password: "demo123",
  name: "Aarav Deshmukh",
  batch: "Class 12 • IIT-JEE & MHT-CET (Morning)",
  rollNo: "NC-12-014",
  attendance: "94%",
  testsCompleted: "18 / 20",
};
