import {
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  GraduationCap,
  Languages,
  Leaf,
  LineChart,
  Microscope,
  ShieldCheck,
  Sparkles,
  Trophy,
  UsersRound,
  Zap
} from "lucide-react";

export const personal = {
  name: "Kashvini S",
  title: "Artificial Intelligence & Data Science Student",
  headline:
    "Building intelligent software solutions using Artificial Intelligence, Machine Learning, Data Science, and Full Stack Development to solve real-world problems.",
  summary:
    "Kashvini S is an AI & DS undergraduate, problem solver, machine learning enthusiast, and software developer with a strong interest in data-driven products, intelligent automation, and applied full stack engineering.",
  github: "https://github.com/Kashvini965",
  githubUser: "Kashvini965",
  linkedin: "https://www.linkedin.com/in/kashvini-saravanavel-642854419",
  email: "your.email@example.com",
  phone: "+91 XXXXX XXXXX",
  location: "India",
  resumePath: "/resume/Kashvini-S-Resume.pdf",
  profileImage: "/assets/profile-placeholder.svg"
};

export const navItems = [
  "Home",
  "About",
  "Skills",
  "Projects",
  "Experience",
  "Education",
  "Hackathons",
  "Certificates",
  "GitHub",
  "Contact"
] as const;

export const highlights = [
  { label: "CGPA", value: "8.22" },
  { label: "Core Projects", value: "6+" },
  { label: "Certifications", value: "6+" },
  { label: "Languages", value: "5" }
];

export const aboutTimeline = [
  {
    year: "2023",
    title: "Started B.Tech AI & DS",
    body: "Focused on artificial intelligence, data science, programming fundamentals, and product-minded problem solving."
  },
  {
    year: "2024",
    title: "Built Applied ML Foundations",
    body: "Strengthened Python, EDA, machine learning, Pandas, NumPy, Scikit-learn, and project documentation."
  },
  {
    year: "2025",
    title: "Data Science Internship",
    body: "Worked with Nitroware Technologies Pvt Ltd on data analysis and ML-oriented Python workflows."
  },
  {
    year: "Now",
    title: "AI Product Builder",
    body: "Exploring intelligent software through full stack development, AI extensions, computer vision, and analytics."
  }
];

export const skillGroups = [
  {
    title: "Programming",
    icon: Code2,
    skills: ["Python", "Java", "SQL", "Machine Learning", "EDA"]
  },
  {
    title: "Frameworks",
    icon: BrainCircuit,
    skills: ["React", "Node.js", "Express", "Flask", "Tailwind", "TensorFlow", "OpenCV", "TypeScript"]
  },
  {
    title: "Libraries",
    icon: Database,
    skills: ["Pandas", "NumPy", "Scikit-learn"]
  },
  {
    title: "Tools",
    icon: Sparkles,
    skills: ["Git", "GitHub", "VS Code"]
  },
  {
    title: "Soft Skills",
    icon: UsersRound,
    skills: ["Leadership", "Communication", "Critical Thinking", "Time Management", "Management"]
  },
  {
    title: "Languages",
    icon: Languages,
    skills: ["English", "Tamil", "Hindi", "Telugu", "Kannada"]
  }
];

export const experience = [
  {
    role: "Data Science Intern",
    company: "Nitroware Technologies Pvt Ltd",
    period: "Internship",
    icon: BriefcaseBusiness,
    points: [
      "Applied Python-based data analysis workflows across structured datasets.",
      "Used Pandas, NumPy, and Scikit-learn for exploration, preprocessing, and model-oriented experimentation.",
      "Built stronger practical intuition for machine learning pipelines, feature analysis, and technical communication."
    ],
    stack: ["Python", "Machine Learning", "Scikit-learn", "Pandas", "NumPy", "Data Analysis"]
  }
];

export const projects = [
  {
    title: "Smart Neuro Adaptive Learning System",
    category: "AI Product",
    icon: BrainCircuit,
    description:
      "An intelligent learning platform concept that adapts content and interventions based on learner behavior and performance signals.",
    problem:
      "Traditional learning systems often treat every learner the same, even when attention, confidence, and concept mastery vary widely.",
    solution:
      "Designed an adaptive AI workflow that observes learning signals, recommends personalized learning paths, and gives educators clearer insights.",
    architecture:
      "Learner interface, event tracking layer, ML recommendation engine, analytics dashboard, and feedback loop for continuous personalization.",
    tech: ["Python", "Machine Learning", "React", "Flask", "Data Analysis"],
    features: ["Adaptive learning paths", "Progress insights", "Personalized recommendations", "Educator analytics"],
    challenges: ["Modeling learning behavior responsibly", "Keeping recommendations explainable", "Designing usable analytics"],
    future: ["Add live classroom pilots", "Integrate LLM tutoring", "Improve privacy-preserving analytics"],
    github:
      "https://github.com/Kashvini965/Smart-Neuro-Adaptive-Learning-Platform-for-Personalized-Education-and-Cognitive-development",
    live: ""
  },
  {
    title: "Shield AI",
    category: "Browser Safety",
    icon: ShieldCheck,
    description:
      "A safe chat browser protection extension concept that flags harmful prompts, risky browsing patterns, and unsafe user interactions.",
    problem:
      "Users can encounter manipulative, unsafe, or privacy-invasive conversations while browsing and using AI-assisted tools.",
    solution:
      "Created a protection layer that evaluates context, warns users, and helps them make safer decisions before sharing sensitive information.",
    architecture:
      "Browser extension content script, safety classifier, local rules layer, warning UI, and optional reporting analytics.",
    tech: ["JavaScript", "AI Safety", "Browser Extension", "NLP"],
    features: ["Risk warnings", "Sensitive data prompts", "Lightweight extension UI", "Safety classification"],
    challenges: ["Reducing false positives", "Keeping the experience unobtrusive", "Balancing safety with usability"],
    future: ["Add multilingual detection", "Offer organization policies", "Improve on-device inference"],
    github: "https://github.com/Kashvini965/MessageGuard-AI",
    live: ""
  },
  {
    title: "AI Powered Precision Agriculture",
    category: "AI for Good",
    icon: Leaf,
    description:
      "A data-driven agriculture solution for crop insights, condition monitoring, and decision support using applied AI.",
    problem:
      "Farmers need timely, localized intelligence for crop health, weather variation, and yield-supporting interventions.",
    solution:
      "Combined AI analysis with agricultural signals to surface actionable recommendations that support smarter field decisions.",
    architecture:
      "Data intake, preprocessing pipeline, ML inference layer, recommendation engine, and farmer-facing dashboard.",
    tech: ["Python", "TensorFlow", "Pandas", "React", "Data Science"],
    features: ["Crop insights", "Recommendation engine", "Data visualization", "Condition monitoring"],
    challenges: ["Handling noisy field data", "Designing recommendations for real-world constraints", "Making the UI accessible"],
    future: ["Add satellite imagery", "Deploy mobile-first workflows", "Connect IoT sensor feeds"],
    github: "https://github.com/Kashvini965/AI-Precision-Farming",
    live: ""
  },
  {
    title: "Indian Sign Language Translator",
    category: "Computer Vision",
    icon: Microscope,
    description:
      "A computer vision translator concept for recognizing Indian Sign Language gestures and supporting more inclusive communication.",
    problem:
      "Communication barriers can make everyday interactions difficult for people who rely on sign language.",
    solution:
      "Built a vision-based recognition pipeline to classify gestures and translate them into readable text outputs.",
    architecture:
      "Camera input, frame preprocessing, hand/gesture feature extraction, classifier, and accessible translation UI.",
    tech: ["Python", "OpenCV", "TensorFlow", "Computer Vision"],
    features: ["Gesture recognition", "Realtime camera flow", "Accessible UI", "Expandable gesture classes"],
    challenges: ["Lighting variation", "Gesture similarity", "Dataset size and diversity"],
    future: ["Expand vocabulary", "Add sentence-level translation", "Optimize for mobile cameras"],
    github: "https://github.com/Kashvini965/Indian_Sign_Language_Translator",
    live: ""
  },
  {
    title: "Landslide Detection System",
    category: "Predictive AI",
    icon: LineChart,
    description:
      "A predictive detection system concept for identifying landslide-prone conditions from environmental and terrain signals.",
    problem:
      "Landslides can cause serious harm when communities do not have early indicators or accessible risk insights.",
    solution:
      "Proposed a model-driven alerting workflow that identifies risk patterns and visualizes vulnerability zones.",
    architecture:
      "Environmental data pipeline, feature engineering, ML risk model, alert scoring, and map-based dashboard.",
    tech: ["Python", "Scikit-learn", "Pandas", "Data Visualization"],
    features: ["Risk scoring", "Pattern detection", "Dashboard insights", "Alert-ready architecture"],
    challenges: ["Data reliability", "Spatial variability", "Communicating uncertainty clearly"],
    future: ["Integrate GIS layers", "Use real-time rainfall data", "Build community alert workflows"],
    github: "https://github.com/Kashvini965/Landslide-Detection",
    live: ""
  },
  {
    title: "Wireless Power Transmitter",
    category: "Hardware Innovation",
    icon: Zap,
    description:
      "A hardware-focused engineering project exploring wireless energy transmission principles and practical prototyping.",
    problem:
      "Wired charging and physical connectors can limit convenience, durability, and design flexibility in small systems.",
    solution:
      "Created a prototype-oriented exploration of wireless power transfer with attention to range, efficiency, and safety.",
    architecture:
      "Power source, oscillator circuit, transmitter coil, receiver coil, rectification, and output load validation.",
    tech: ["Electronics", "Prototyping", "Circuit Design", "Testing"],
    features: ["Wireless transfer prototype", "Circuit experimentation", "Efficiency checks", "Hardware documentation"],
    challenges: ["Power loss", "Coil alignment", "Heat and safety considerations"],
    future: ["Improve coil geometry", "Measure efficiency across distances", "Package a safer demo enclosure"],
    github: personal.github,
    live: ""
  }
];

export const hackathons = [
  { name: "Smart India Hackathon", tag: "SIH", icon: Trophy, body: "Problem-first innovation and fast teamwork across AI/product ideas." },
  { name: "Codher'26", tag: "Women in Tech", icon: Sparkles, body: "Competitive building experience with a focus on inclusive technology." },
  { name: "Fiestaa'26", tag: "Innovation", icon: Award, body: "Presented and refined ideas through rapid iteration and peer feedback." },
  { name: "Dhruva 2026", tag: "Build Sprint", icon: Zap, body: "Collaborative hackathon experience spanning ideation, prototyping, and pitching." }
];

export const certifications = [
  { name: "NPTEL", detail: "Elite + Gold", icon: Award, ribbon: "Gold" },
  { name: "NPTEL", detail: "Elite + Silver", icon: Award, ribbon: "Silver" },
  { name: "Privacy & Security", detail: "Certification", icon: ShieldCheck, ribbon: "Security" },
  { name: "Human Computer Interaction", detail: "HCI", icon: UsersRound, ribbon: "UX" },
  { name: "Infosys Springboard", detail: "Python", icon: Code2, ribbon: "Python" },
  { name: "Infosys Springboard", detail: "R Programming", icon: Database, ribbon: "Data" }
];

export const education = [
  {
    institution: "Dr NGP Institute of Technology",
    degree: "B.Tech Artificial Intelligence & Data Science",
    period: "2023 - 2027",
    result: "CGPA 8.22",
    icon: GraduationCap,
    notes: ["AI & DS undergraduate", "Machine Learning and Data Science focus", "Software development practice"]
  },
  {
    institution: "Higher Secondary School",
    degree: "School Education",
    period: "Completed",
    result: "92%",
    icon: Award,
    notes: ["Third Rank", "NGC Member", "Strong academic foundation"]
  }
];
