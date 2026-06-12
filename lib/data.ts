// ============================================================
// ALL SITE CONTENT LIVES HERE.
// Edit text, links, tags, etc. in this file only — no component
// changes needed. Photos: drop files into /public/photos/ using
// the exact filenames listed in `aboutPhoto` and `gallery` below
// and they will appear automatically (placeholders show until then).
// ============================================================

export const personal = {
  name: "Wyatt Harris",
  title: "Computer Engineer & Builder",
  email: "wharris2023@gmail.com",
  linkedin: "https://linkedin.com/in/wyatt-harris-2123swe",
  github: "https://github.com/wharris23",
  location: "Gainesville, FL",
  greeting: "Hello, I'm",
  bio: "UF Computer Engineering student building at the intersection of embedded systems, machine learning, and product. Currently doing defense electronics work at Sparton and building tools that solve real problems.",
  subtitles: [
    "Computer Engineer.",
    "Embedded Systems Developer.",
    "ML Researcher.",
    "Product Builder.",
    "Eagle Scout.",
  ],
  resumeUrl: "/resume.pdf",
};

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Contact", href: "#contact" },
];

// ------------------------------------------------------------
// ABOUT
// ------------------------------------------------------------

export const about = {
  label: "About Me",
  heading: "Building at the intersection of hardware, intelligence, and product.",
  paragraphs: [
    "My background runs on three tracks at once — embedded systems work at Sparton, machine learning research at UF, and product leadership at GatorFintech. That's not a lack of focus; it's intentional. I want to understand the full stack, from silicon to software to the person actually using the thing.",
    "I earned Eagle Scout in March 2023 after seven years in Scouting. Beyond the badge, it's where I learned leadership, follow-through, and service — the foundation everything since has been built on.",
    "I co-founded GatorFintech because I saw a gap at UF. I helped found the ETPi Psi Colony as a founding brother. I'm building REACH because I needed it for my own job search. The pattern is simple: see a problem, build the thing.",
  ],
};

// Drop a photo at /public/photos/profile.jpg to replace the placeholder.
export const aboutPhoto = {
  src: "/photos/profile.jpg",
  alt: "Wyatt Harris",
  placeholderLabel: "Photo coming soon — professional headshot",
};

export const stats = [
  { value: "3.3", label: "GPA", numeric: 3.3, decimals: 1 },
  { value: "1st", label: "Place · SwampHacks XI" },
  { value: "2", label: "Publications", numeric: 2, decimals: 0 },
  { value: "Eagle", label: "Scout · 2023" },
];

export type SkillCategory = {
  name: string;
  color: string; // border / accent color for the category
  skills: string[];
};

export const skills: SkillCategory[] = [
  {
    name: "Hardware & Embedded",
    color: "#0A84FF",
    skills: [
      "C / C++", "VHDL", "FPGA", "ARM Assembly", "ESP32", "I2C / SPI / UART",
      "Oscilloscopes", "Logic Analyzer", "Waveforms", "LTSpice", "ModelSim",
      "Soldering", "Microcontroller Development",
    ],
  },
  {
    name: "Languages",
    color: "#30D158",
    skills: [
      "C++", "C", "Python", "JavaScript", "TypeScript", "Java", "VHDL",
      "ARM Assembly", "HTML/CSS", "MATLAB",
    ],
  },
  {
    name: "ML & AI",
    color: "#a78bfa",
    skills: [
      "Random Forest", "Logistic Regression", "YOLO", "FinBERT", "Gemini API",
      "scikit-learn", "pandas", "numpy", "matplotlib", "seaborn",
    ],
  },
  {
    name: "Full Stack",
    color: "#FF9F0A",
    skills: [
      "Next.js", "React", "Node.js", "Express.js", "Flask", "TailwindCSS",
      "Supabase", "MongoDB", "Socket.io", "Vercel",
    ],
  },
  {
    name: "Tools & Dev",
    color: "#86868B",
    skills: [
      "Git", "GitHub", "VS Code", "JetBrains", "Jupyter", "Colab",
      "Catch2", "OpenCV", "D3.js", "Framer Motion",
    ],
  },
];

// ------------------------------------------------------------
// EXPERIENCE & EDUCATION (timeline — newest first)
// ------------------------------------------------------------

export type TimelineEntry = {
  org: string;
  role: string;
  period: string;
  color: string;
  bullets: string[];
  tags: string[];
  /** Optional role progression arc, oldest → newest (rendered as a path). */
  progression?: string[];
};

export const experience: TimelineEntry[] = [
  {
    org: "Sparton Corporation",
    role: "Software Engineering Intern",
    period: "Summer 2026",
    color: "#0A84FF",
    bullets: [
      "Developing embedded software for defense electronics systems, working across two projects in the embedded systems realm involving real-time processing and FPGA-based design.",
    ],
    tags: ["VHDL", "C++", "Embedded", "Defense", "FPGA"],
  },
  {
    org: "UF Research Lab — Career Advising Platform",
    role: "Undergraduate Researcher & Team Lead",
    period: "August 2025 – Present",
    color: "#30D158",
    bullets: [
      "Leading development of a full-stack ML-powered student career advising platform (Next.js/React, Flask, TailwindCSS).",
      "Designed interactive visualizations and recommendation algorithms to translate complex statistical modeling into actionable insights.",
      "Integrates real-time resume analysis and US course API data.",
    ],
    tags: ["Next.js", "React", "Flask", "Python", "ML", "Team Lead"],
  },
  {
    org: "GatorFintech",
    role: "IVP & Co-Founder",
    period: "January 2024 – Present",
    color: "#FF9F0A",
    bullets: [
      "Co-founded and lead product strategy for UF's fintech club.",
      "Building a Sentiment-Driven Algorithmic Trading Signal System: Python/FinBERT NLP pipeline → C++ execution engine → edge AI inference on embedded hardware.",
      "Own member experience, semester roadmaps, and feedback loops.",
    ],
    tags: ["Python", "C++", "FinBERT", "Product", "Edge AI"],
  },
  {
    org: "UF Research Lab — ML Internship Prediction",
    role: "Undergraduate Researcher",
    period: "February 2024 – June 2025",
    color: "#30D158",
    bullets: [
      "Built a Random Forest classifier predicting internship participation at 71% accuracy (0.77 ROC-AUC) using Python/scikit-learn.",
      "Co-authored a peer-reviewed research paper published at a SIGCSE-adjacent venue.",
      "Designed data visualizations to communicate model performance.",
    ],
    tags: ["Python", "scikit-learn", "Random Forest", "Research", "LaTeX"],
  },
  {
    org: "ETPi Psi Service Fraternity",
    role: "President (Current)",
    period: "January 2024 – Present",
    color: "#a78bfa",
    bullets: [
      "Founding brother of the UF Colony — helped establish the chapter from scratch.",
      "Each role earned, not assigned — reflects sustained commitment and trust from the chapter over time.",
    ],
    tags: ["Leadership", "Service", "Community", "Founding Member"],
    progression: [
      "Founding Regional Delegate",
      "Social Chair",
      "Fraternity Education Officer",
      "President",
    ],
  },
  {
    org: "University of Florida",
    role: "B.S. Computer Engineering",
    period: "August 2023 – May 2027",
    color: "#0A84FF",
    bullets: [
      "GPA: 3.3 | University Scholars Program",
      "Relevant Coursework: Data Structures & Algorithms, Operating Systems, Computer Organization, Microprocessor Applications, Digital Logic, Software Engineering, IoT Development, Circuits.",
    ],
    tags: ["Computer Engineering", "University Scholars"],
  },
];

// ------------------------------------------------------------
// PROJECTS
// ------------------------------------------------------------

export type Project = {
  title: string;
  subtitle?: string;
  badge?: string;
  award?: string;
  description: string;
  role?: string;
  tech: string[];
  links: { label: string; href: string }[];
  status?: string;
  /** Drop a screenshot at this path in /public to replace the placeholder. */
  image?: { src: string; placeholderLabel: string };
  featured?: boolean;
};

export const projects: Project[] = [
  {
    featured: true,
    award: "1st Place · SwampHacks XI · 40+ Teams",
    title: "AEGIS — AI-Powered PPE Safety System",
    subtitle:
      "Automated workplace safety compliance using computer vision, IoT hardware, and natural language AI",
    description:
      "An intelligent entry checkpoint system built in 24 hours at SwampHacks XI. Workers scan RFID or enter a PIN → YOLO detects PPE compliance in real time → Gemini generates natural language feedback on missing gear → access granted or denied. Creates digital audit trails and compliance dashboards for managers.",
    role:
      "Embedded hardware integration (ESP32, RFID, keypad via Serial), co-PM, computer vision pipeline, React UI, MongoDB setup, ElevenLabs TTS integration",
    tech: [
      "YOLO", "Gemini API", "Python", "React", "ESP32", "Node.js",
      "Flask", "MongoDB", "OpenCV", "ElevenLabs", "Socket.io", "TypeScript",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/AndrewFesenko/SwampHacksXI" },
      { label: "Devpost", href: "https://devpost.com/software/aegis-axf8et" },
    ],
    image: {
      src: "/photos/aegis.jpg",
      placeholderLabel: "Screenshot coming soon — PPE detection in action",
    },
  },
  {
    badge: "Live · Open Source (Planned)",
    title: "REACH — Networking CRM",
    description:
      "Full-featured PWA built for my own job search. AI advisor with full CRM context, threaded communications log, D3.js network relationship graph, resume generator with ATS optimization, Google Calendar + Gmail integration, analytics with health score, LeetCode prep tracker.",
    tech: ["Next.js", "React", "Supabase", "Gemini", "D3.js", "Vercel"],
    links: [
      { label: "Live Site", href: "https://reach-ten-delta.vercel.app" },
      { label: "GitHub", href: "https://github.com/wharris23/reach-crm" },
    ],
  },
  {
    badge: "Course Project",
    title: "Auto-Sorting Waste System",
    description:
      "Embedded system using ESP32, ultrasonic sensors, and a camera module to autonomously classify and sort waste. Firmware in C/C++ with hardware interfaces over UART/I2C. Full SDLC: hardware bring-up, integration, testing, debugging with serial debuggers and logic-level diagnostics.",
    tech: ["C++", "ESP32", "Arduino", "I2C", "UART", "PWM", "OpenCV"],
    links: [],
  },
  {
    badge: "In Development",
    title: "Sentiment-Driven Trading Signal System",
    description:
      "GatorFintech flagship project. Three-layer architecture: Python/FinBERT NLP pipeline analyzing market sentiment → C++ high-frequency execution engine → edge AI inference on embedded hardware for low-latency signal generation.",
    tech: ["Python", "FinBERT", "C++", "FPGA", "Edge AI", "NLP"],
    links: [],
    status: "Building Summer 2026",
  },
  {
    badge: "Research Project · In Progress",
    title: "ML Career Advising Platform",
    description:
      "Full-stack platform providing ML-based career advice, course recommendations, and resume feedback for CS undergraduates. Integrates US course API, real-time resume analysis, and interactive data visualizations. Team lead and co-PM role.",
    tech: ["Next.js", "React", "Flask", "Python", "TailwindCSS", "ML"],
    links: [],
  },
];

// ------------------------------------------------------------
// RESEARCH
// ------------------------------------------------------------

export type ResearchEntry = {
  badge: string;
  badgeColor: string;
  title: string;
  authors?: string;
  affiliation?: string;
  abstract: string;
  metrics?: string[];
  role?: string;
  venue?: string;
  tools: string[];
  links: { label: string; href: string }[];
};

export const research: ResearchEntry[] = [
  {
    badge: "Published · Peer-Reviewed",
    badgeColor: "#30D158",
    title:
      "Predicting Internship Participation Across Machine Learning Algorithms",
    authors: "Wyatt Harris, Kristen Moy, Divya Verma · Advisor: Amanpreet Kapoor",
    affiliation: "University of Florida, CISE Department",
    abstract:
      "Compared four ML algorithms (Random Forest, Logistic Regression, KNN, Neural Networks) on N=518 undergraduate survey data to predict CS internship participation. Random Forest and Logistic Regression tied at 71% accuracy (AUC: 0.77), with Career Fairs, Team Leadership, and Year in School as top predictive features.",
    metrics: ["71% Accuracy", "0.77 AUC", "N=518 Dataset", "4 Algorithms"],
    tools: ["Python", "scikit-learn", "pandas", "numpy", "matplotlib", "LaTeX"],
    links: [
      { label: "View Poster", href: "/research-poster.pdf" },
      { label: "View Paper", href: "/research-paper.pdf" },
    ],
  },
  {
    badge: "In Progress · 2026",
    badgeColor: "#FF9F0A",
    title:
      "ML-Powered Student Career Intelligence Platform (Working Title)",
    abstract:
      "Extending prior internship prediction research with a full-stack career advising application. Real-time resume analysis, course-based recommendation algorithms, and interactive data visualizations to help CS students navigate internship preparation.",
    role: "Team Lead & Co-PM — Next.js/React frontend, Flask ML pipeline, statistical modeling",
    venue: "IEEE TALE · SIGCSE (TBD)",
    tools: ["Next.js", "React", "Flask", "Python", "TailwindCSS", "scikit-learn"],
    links: [],
  },
];

// ------------------------------------------------------------
// PERSONAL / LIFE
// ------------------------------------------------------------

export const life = {
  label: "About the Person",
  heading: "Engineer by study. Builder by nature.",
};

// Drop photos into /public/photos/ with these exact filenames and
// they will replace the placeholders automatically.
export type GalleryItem = {
  src: string;
  caption: string;
  placeholderLabel: string;
};

export const gallery: GalleryItem[] = [
  {
    src: "/photos/soccer.jpg",
    caption: "Orlando City youth days",
    placeholderLabel: "Photo coming soon — soccer",
  },
  {
    src: "/photos/campus.jpg",
    caption: "Gainesville life",
    placeholderLabel: "Photo coming soon — campus / Gainesville",
  },
  {
    src: "/photos/fraternity.jpg",
    caption: "ETPi Psi events",
    placeholderLabel: "Photo coming soon — fraternity",
  },
  {
    src: "/photos/hackathon.jpg",
    caption: "SwampHacks XI — 1st place team",
    placeholderLabel: "Photo coming soon — hackathon team",
  },
  {
    src: "/photos/outdoors.jpg",
    caption: "Outdoors",
    placeholderLabel: "Photo coming soon — outdoors",
  },
  {
    src: "/photos/workspace.jpg",
    caption: "The workspace",
    placeholderLabel: "Photo coming soon — investing setup / workspace",
  },
];

export const interests = [
  { emoji: "🦅", title: "Eagle Scout", text: "Leadership, service, and the outdoors since 2016" },
  { emoji: "⚽", title: "Soccer", text: "Played youth soccer with Orlando City" },
  { emoji: "📈", title: "Investing", text: "Long positions in semiconductors, defense, quantum ETFs" },
  { emoji: "🏛️", title: "Service Fraternity", text: "Founding brother of ETPi Psi Colony at UF" },
  { emoji: "🎮", title: "Strategy Gaming", text: "Competitive state-level Whiteout Survival" },
  { emoji: "🔧", title: "Building", text: "If there's a problem I'll probably build something for it" },
];

// ------------------------------------------------------------
// CONTACT
// ------------------------------------------------------------

export const contact = {
  label: "Get in Touch",
  heading: "Let's build something worth talking about.",
  subtext:
    "Open to conversations about embedded systems, ML, product, defense tech, or anything at the interesting intersections. Whether it's a coffee chat, a referral, or a collaboration — reach out.",
};

export const footer = {
  line: "Designed & built by Wyatt Harris · 2026",
};
