export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  githubUrl: string;
  demoUrl?: string;
  isFeatured?: boolean;
  type: 'backend' | 'iot' | 'dsa';
}

export interface SkillCategory {
  title: string;
  skills: { name: string; level?: string }[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description: string;
  credentialUrl?: string;
}

export interface RoadmapItem {
  title: string;
  items: string[];
  status: 'completed' | 'improving' | 'future';
}

export const personalInfo = {
  name: "Sahil Gaurav",
  badge: "Software Engineering Aspirant",
  taglines: [
    "Software Engineering Aspirant",
    "C++ Developer",
    "Python Developer",
    "Cloud Computing Enthusiast",
    "Backend Developer",
    "DSA Learner"
  ],
  bio: "Computer Science & Engineering student at Lovely Professional University with a strong interest in software development, cloud computing, backend systems, Linux, and problem solving.",
  detailedAbout: "I am a Computer Science & Engineering student building strong foundations in software engineering, cloud computing, backend development, and problem solving. I focus on understanding systems from the ground up, whether it is Linux environments, cloud ecosystems, database schemas, or writing clean and optimal code. I believe in learning the technology required to solve the problem rather than limiting myself to a fixed stack, and I am always looking for opportunities to grow and collaborate.",
  email: "sahilgaurav62068@gmail.com",
  linkedin: "https://www.linkedin.com/in/sahil-gaurav",
  github: "https://github.com/sahilgaurav01",
  phone: "+91-6206848569",
  cvUrl: "Sahil_Gaurav_CV.pdf",
  education: {
    institution: "Lovely Professional University (LPU)",
    degree: "B.Tech in Computer Science & Engineering",
    cgpa: "7.71 / 10",
    timeline: "Aug 2025 – Aug 2029"
  },
  mindsetQuote: "Building skills today. Engineering solutions tomorrow.",
  learningPhilosophy: "I believe in learning the technology required to solve the problem rather than limiting myself to a fixed stack."
};

export const quickStats = [
  { value: "7.71", label: "Current CGPA", sub: "LPU Academic Standing" },
  { value: "C / C++ / Python", label: "Programming Core", sub: "OOP & Scripting Languages" },
  { value: "Cloud + Linux", label: "Primary Focus", sub: "AWS Ecosystem & Systems" },
  { value: "AWS Cloud Club", label: "Core Member (LPU)", sub: "Active Developer Community" }
];

export const developerObjectCode = `const developer = {
  name: "Sahil Gaurav",
  role: "Software Engineering Aspirant",
  languages: ["C", "C++", "Python", "SQL"],
  interests: ["Cloud", "Backend (Node/Express)", "MongoDB", "DSA", "Linux"],
  mindset: "Always Learning",
  philosophy: "Learn → Build → Solve → Grow"
};`;

export const skillCategories: SkillCategory[] = [
  {
    title: "Programming Languages",
    skills: [
      { name: "C" },
      { name: "C++" },
      { name: "Python" }
    ]
  },
  {
    title: "Backend Development",
    skills: [
      { name: "Node.js", level: "Learning" },
      { name: "Express.js", level: "Learning" },
      { name: "FastAPI" },
      { name: "Django" },
      { name: "Django REST Framework" },
      { name: "Python Backend Development" },
      { name: "REST APIs" },
      { name: "JWT Authentication" }
    ]
  },
  {
    title: "Databases",
    skills: [
      { name: "SQL" },
      { name: "PostgreSQL" },
      { name: "MySQL" },
      { name: "MongoDB", level: "Learning" },
      { name: "NoSQL" }
    ]
  },
  {
    title: "Cloud & Systems",
    skills: [
      { name: "Cloud Computing" },
      { name: "Linux" },
      { name: "AWS & Cloud Ecosystem" }
    ]
  },
  {
    title: "Developer Tools",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "VS Code" },
      { name: "Postman", level: "Learning" },
      { name: "Uvicorn" },
      { name: "SQLAlchemy" },
      { name: "Alembic" }
    ]
  },
  {
    title: "Computer Science Foundations",
    skills: [
      { name: "Data Structures & Algorithms", level: "Currently Learning / Improving" },
      { name: "Object-Oriented Programming (OOP)" },
      { name: "Database Concepts" },
      { name: "Computer Networks" }
    ]
  }
];

export const projects: Project[] = [
  {
    id: "ai-research-assistant",
    title: "AI Research Assistant",
    category: "AI / Backend / FastAPI",
    description: "An AI-focused research assistant backend designed to manage users, JWT authentication, document uploads, PDF text extraction, and research-oriented document processing.",
    technologies: ["Python", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "JWT", "bcrypt", "REST API"],
    features: [
      "User registration and JWT-based authentication",
      "Secure password hashing with bcrypt",
      "Protected user profile endpoints",
      "PDF document upload and text extraction capabilities",
      "Modular backend architecture with API routing",
      "Database migrations and ORM management via SQLAlchemy & Alembic"
    ],
    githubUrl: "https://github.com/sahilgaurav01/ai-research-assistant", // editable placeholder
    isFeatured: true,
    type: "backend"
  },
  {
    id: "smart-insect-detection",
    title: "Smart Insect Detection System",
    category: "IoT / Embedded Systems",
    description: "A smart insect detection and monitoring system combining sensors, microcontrollers, camera capabilities, and communication modules for agricultural and biological monitoring.",
    technologies: ["Arduino Uno", "ESP32-CAM", "PIR Sensor", "Ultrasonic Sensor", "LDR Sensor", "RGB LED", "GSM Module", "Battery Module"],
    features: [
      "Motion detection via Passive Infrared (PIR) sensor",
      "Distance measurement using Ultrasonic sensor",
      "Ambient light-level sensing with LDR",
      "Camera-based monitoring and capture with ESP32-CAM",
      "Visual alerts via RGB LED indicator",
      "SMS notification dispatch using GSM Module"
    ],
    githubUrl: "https://github.com/sahilgaurav01/smart-insect-detection", // editable placeholder
    isFeatured: false,
    type: "iot"
  },
  {
    id: "dsa-journey",
    title: "DSA & Problem Solving Journey",
    category: "Problem Solving / Algorithms",
    description: "A record of structured data structures and algorithm preparation, focusing on logic, complexity analysis, and coding paradigms.",
    technologies: ["C++", "C", "Python", "Complexity Analysis"],
    features: [
      "Core topics studied: Arrays, Searching, Sorting, Binary Search, Hashing",
      "Solved key algorithmic problems: Two Sum, Remove Duplicates, Remove Element",
      "Systematic study of Time and Space Complexity (Big O notation)",
      "Focusing on logical correctness and execution optimization"
    ],
    githubUrl: "https://github.com/sahilgaurav01/dsa-practice", // editable placeholder
    isFeatured: false,
    type: "dsa"
  }
];

export const experience = [
  {
    organization: "AWS Cloud Club LPU",
    role: "Core Member",
    timeline: "Ongoing",
    description: "Actively involved in the AWS Cloud Club at Lovely Professional University, engaging with cloud technologies, learning opportunities, technical activities, and the developer community."
  },
  {
    organization: "LPU × Times of India",
    role: "Community Development Volunteer",
    timeline: "July 2026",
    description: "Mobilized and registered 250+ school students for the TCTC 2026 online quiz through direct school outreach and student engagement. Conducted interactive environmental awareness sessions covering pollution, waste management, resource conservation, and sustainable practices. Coordinated with school authorities and maintained a 250-student Excel database, strengthening communication, leadership, data management, and documentation skills."
  }
];

export const certifications: Certification[] = [
  {
    title: "Oracle Data Platform 2025 Certified Foundations Associate",
    issuer: "Oracle University",
    date: "Jun 2026",
    description: "Foundational certification covering database services, autonomous databases, cloud data platform components, and data management architecture in Oracle Cloud Infrastructure (OCI).",
    credentialUrl: ""
  },
  {
    title: "TuteDude C++ Course",
    issuer: "TuteDude",
    date: "Jun 2026",
    description: "Structured learning program covering C++ language fundamentals, control flow, object-oriented concepts, and memory structures.",
    credentialUrl: ""
  },
  {
    title: "C++ Programming",
    issuer: "Saylor University",
    date: "Feb 2026",
    description: "Completed comprehensive college-level coursework in C++ programming covering loops, functions, structured data, pointers, and custom templates.",
    credentialUrl: ""
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Infosys Springboard",
    date: "Feb 2026",
    description: "Foundational training course detailing cloud architectures, cloud virtualization, deployment topologies, and key cloud paradigms.",
    credentialUrl: ""
  }
];

export const roadmap: RoadmapItem[] = [
  {
    title: "Completed / Familiar",
    status: "completed",
    items: ["C Programming", "C++ Programming", "Python basics", "SQL & Databases", "Linux fundamentals", "Git & GitHub version control", "Cloud computing fundamentals", "Object-Oriented Programming (OOP) concepts", "Backend APIs foundations"]
  },
  {
    title: "Currently Improving",
    status: "improving",
    items: ["Data Structures & Algorithms (DSA)", "Node.js & Express.js backend development", "MongoDB database design", "API Testing with Postman", "Competitive Programming & logical puzzles", "Backend Development with FastAPI", "Cloud Computing & AWS services", "Operating Systems & Linux systems programming"]
  },
  {
    title: "Future / Exploring",
    status: "future",
    items: ["Advanced Systems Design", "Docker & Kubernetes containerization", "Continuous Integration / Continuous Deployment (CI/CD) pipelines", "Production-grade backend architectures"]
  }
];

export const educationList = [
  {
    institution: "Lovely Professional University (LPU)",
    degree: "B.Tech in Computer Science & Engineering",
    cgpa: "7.71 / 10",
    timeline: "Aug 2025 – Aug 2029",
    location: "Phagwara, Punjab",
    details: "Engaging in core academic modules covering Software Engineering, OOP, Database Management Systems, Operating Systems, Computer Networks, and Cloud-native structures. Core member of AWS Cloud Club."
  },
  {
    institution: "Y.B.K INTER COLLEGE MINAPUR",
    degree: "Intermediate (Class XII)",
    cgpa: "Percentage: 80.2%",
    timeline: "Apr 2022 – Mar 2024",
    location: "Muzaffarpur, Bihar",
    details: "Completed secondary education under PCM stream (Physics, Chemistry, Mathematics) with excellent scores."
  }
];
