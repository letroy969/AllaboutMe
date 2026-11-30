import { useState, useEffect, useRef, useCallback, memo } from "react"
import * as THREE from 'three'
import {
  Github, Linkedin, Mail, Code2, Award, Globe,
  ExternalLink, ArrowRight, Zap, Share2, User,
  MessageSquare, Download, ChevronRight, Layers, Shield,
  X, Send, Bot, Sparkles, Menu, MapPin, Clock, AtSign, Search,
  GraduationCap, BookOpen, Rocket, Cpu, Cloud, Database,
  BarChart3, GitBranch, Wrench
} from "lucide-react"

/* ─── CONSTANTS ─────────────────────────────────────────────── */
const PURPLE='#7c3aed', TEAL='#06b6d4', PINK='#ec4899'
const BG='#04030e', BORDER='rgba(255,255,255,0.07)'

/* ─── PERSONAL INFO ─────────────────────────────────────────── */
const ME = {
  name:      'Sihle Dladla',
  title:     'Full Stack Developer',
  subtitle:  'Advanced Diploma Holder · ICT Applications Development',
  tagline:   'Building scalable web platforms, emergency-response systems, and cloud infrastructure from Gauteng, South Africa.',
  location:  'Gauteng, South Africa',
  email:     'lindaletroy27@gmail.com',
  github:    'https://github.com/letroy969',
  linkedin:  'https://linkedin.com/in/sihledladla-dev',
  website:   'https://letroy969.github.io/SihleDladla.dev/',
  education: 'Advanced Diploma in ICT (Applications Development) — University of Mpumalanga (UMP)',
  status:    'Open to internships & collaborations',
  pills:     ['React', 'AWS', 'Azure', 'Python', 'Java', 'Docker', 'Cisco'],
}

const ABOUT_COPY = [
  "Hi, I'm Sihle Dladla, an Advanced Diploma in ICT (Applications Development) holder from the University of Mpumalanga, South Africa, building on my Diploma in ICT (Application Development).",
  "I've been passionate about technology from a young age, driven by curiosity and a deep interest in building solutions that solve real-world problems.",
  "My background spans software development, databases, networking, cybersecurity, cloud, and AI, shaped through both formal education and hands-on learning.",
  "Today I'm focused on cloud technologies, AI/Machine Learning, and securing emerging systems, and I'm ready to bring that to a team as a developer who delivers real impact.",
]

const ABOUT_FOCUS = [
  {Icon:Code2,  title:'Software Development', sub:'Full-stack web apps with React, Node & Java', c:'#a78bfa'},
  {Icon:Cloud,  title:'Cloud',                sub:'AWS & Azure infrastructure',                 c:'#38bdf8'},
  {Icon:Shield, title:'Cybersecurity',        sub:'Cisco-trained in defence & ethical hacking', c:'#34d399'},
  {Icon:Cpu,    title:'AI & Machine Learning',sub:'Applied AI and intelligent systems',         c:'#f472b6'},
]

const TIMELINE = {
  meta: {
    name: "Sihle Dladla",
    title: "Software Developer | ICT Application Development",
    status: "available",
    statusMessage: "Building scalable systems from South Africa",
  },
  entries: [
    {
      id: "entry-001",
      date: "2021-01",
      title: "Matriculated",
      description: "Completed secondary education at Valencia Combined School.",
      category: "Education",
      icon: "graduationCap",
      highlight: true,
    },
    {
      id: "entry-002",
      date: "2023-02",
      title: "Diploma in ICT Started",
      description: "Started Diploma in ICT (Application Development) at University of Mpumalanga.",
      category: "Education",
      icon: "bookOpen",
      modules: [
        "Application Development",
        "Information Management",
        "ICT Electives",
        "Information Systems",
        "Communication Network Fundamentals",
        "Multimedia Fundamentals",
        "Professional Communication",
        "ICT Fundamentals",
        "Business Practice",
        "Project",
      ],
    },
    {
      id: "entry-003",
      date: "2025-10",
      title: "Online Student Card System",
      description: "Developed a final-year group project focused on digital student identity and system-based access workflows.",
      category: "Project",
      icon: "cpu",
      highlight: true,
    },
    {
      id: "entry-004",
      date: "2026-05",
      title: "Diploma Graduation",
      description: "Graduated with Diploma in ICT (Application Development).",
      category: "Education",
      icon: "graduationCap",
      highlight: true,
    },
    {
      id: "entry-005",
      date: "2026-02",
      title: "Advanced Diploma Started",
      description: "Started Advanced Diploma in ICT (Application Development) at University of Mpumalanga.",
      category: "Education",
      icon: "rocket",
      highlight: true,
      modules: [
        "Advanced Database IV",
        "Advanced Applications Development",
        "Human Computer Interaction",
        "Research Methodology",
        "Emerging Technologies (AI & Cloud)",
        "Cyber Security",
        "Project IV",
      ],
    },
    {
      id: "entry-006",
      date: "2026",
      title: "UMP-CEIS Emergency Response Platform",
      description: "Developed the Advanced Diploma final-year (Project IV) system: a real-time campus emergency coordination platform with intelligent triage, animated first-aid simulations, voice guidance and a live analytics dashboard.",
      category: "Project",
      icon: "code",
      highlight: true,
      modules: [
        "React",
        "Firebase",
        "Web Speech API",
        "SVG Animations",
        "Three.js",
      ],
    },
    {
      id: "entry-006b",
      date: "2026",
      title: "Advanced Diploma Completed",
      description: "Completed the Advanced Diploma in ICT (Applications Development) at the University of Mpumalanga.",
      category: "Education",
      icon: "graduationCap",
      highlight: true,
    },
    {
      id: "entry-007",
      date: "Jun 2026–October 2026",
      title: "AI Backend Engineering Intern (Online) — Fly Rank AI",
      description: "Built practical backend and applied AI experience with Python, databases and APIs, using testing, version control and independent problem-solving.",
      category: "Experience",
      icon: "cpu",
      highlight: true,
      modules: [
        "Python",
        "Databases & APIs",
        "Testing & Debugging",
        "Version Control",
        "Scalable Backend Solutions",
      ],
    },
    {
      id: "entry-008",
      date: "Feb 2025–Present",
      title: "Freelance Web/Software Developer — Sakari Technologies",
      description: "Delivered full-stack web and software solutions for clients while managing Agile/SDLC workflows, Git/GitHub and project deadlines.",
      category: "Experience",
      icon: "code",
      modules: [
        "Full-Stack Development",
        "Agile / SDLC",
        "Git & GitHub",
        "Client Delivery",
      ],
    },
  ],
}

const TIMELINE_ICONS = {
  graduationCap: GraduationCap,
  bookOpen: BookOpen,
  rocket: Rocket,
  cpu: Cpu,
  wrench: Wrench,
  code: Code2,
}

const STACK_LEGEND = [
  { label:"Cloud & Infra", c:"#FF9900", icon:Cloud },
  { label:"Security", c:"#FCC624", icon:Shield },
  { label:"Backend", c:"#6DB33F", icon:Code2 },
  { label:"Frontend", c:"#61DAFB", icon:Layers },
  { label:"Databases", c:"#336791", icon:Database },
  { label:"Analytics", c:"#F2C811", icon:BarChart3 },
  { label:"DevOps / CI-CD", c:"#2088FF", icon:GitBranch },
  { label:"Dev Tools", c:"#F05032", icon:Wrench },
]

/* ─── TECH SPHERE DATA ──────────────────────────────────────── */
const TECH=[
  {label:'React',        c:'#61DAFB',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg'},
  {label:'Next.js',      c:'#e2e8f0',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg'},
  {label:'TypeScript',   c:'#3178C6',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg'},
  {label:'JavaScript',   c:'#F7DF1E',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg'},
  {label:'Python',       c:'#4B8BBE',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg'},
  {label:'Java',         c:'#ED8B00',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg'},
  {label:'Kotlin',       c:'#7F52FF',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg'},
  {label:'Spring Boot',  c:'#6DB33F',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg'},
  {label:'.NET',         c:'#9B59B6',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg'},
  {label:'AWS',          c:'#FF9900',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg'},
  {label:'Docker',       c:'#2496ED',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg'},
  {label:'Azure',        c:'#00A4EF',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg'},
  {label:'Terraform',    c:'#7B42BC',icon:'https://cdn.simpleicons.org/terraform/7B42BC'},
  {label:'Linux',        c:'#FCC624',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg'},
  {label:'PostgreSQL',   c:'#336791',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg'},
  {label:'MongoDB',      c:'#47A248',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg'},
  {label:'GitHub Actions',c:'#2088FF',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg'},
  {label:'Git',          c:'#F05032',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg'},
  {label:'Pandas',       c:'#9DBBF0',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg'},
  {label:'Jupyter',      c:'#F37626',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg'},
  {label:'Scikit-learn', c:'#F7931E',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg'},
  {label:'Tailwind CSS', c:'#06B6D4',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg'},
  {label:'Kubernetes',   c:'#326CE5',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg'},
  {label:'C++',          c:'#00599C',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg'},
  {label:'C#',           c:'#9B4F96',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg'},
  {label:'HTML',         c:'#E34F26',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg'},
  {label:'CSS',          c:'#1572B6',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg'},
]
;(()=>{
  const N=TECH.length,g=Math.PI*(3-Math.sqrt(5))
  TECH.forEach((t,i)=>{
    const y=1-(i/(N-1))*2,r=Math.sqrt(Math.max(0,1-y*y)),th=g*i
    t.px=Math.cos(th)*r;t.py=y;t.pz=Math.sin(th)*r
  })
})()

/* ─── PROJECTS ──────────────────────────────────────────────── */
const PROJECTS = [
  {
    title:'Student Card System',
    subtitle:'Online Student Card Platform',
    desc:'Web-based system allowing students to apply, upload documents, and access a virtual student card. Admins manage approvals and records digitally — eliminating paper-based processes entirely.',
    tags:['React','Node.js','MongoDB','JWT','Tailwind CSS'],
    color:'#06b6d4',
    img:'projects/thumbs/student-card-preview.webp',
    live:'https://studentcardsystem.onrender.com/', repo:'https://github.com/letroy969/StudentCardSystem',
    badge:'Web App',
  },
  {
    title:'UMP-CEIS',
    subtitle:'Emergency Response Platform',
    desc:'Real-time emergency coordination system with intelligent triage flow, animated first-aid simulations, Web Speech API voice guidance, and a live analytics dashboard — built for real-world campus impact.',
    tags:['React','Web Speech API','Firebase','SVG Animations','Three.js'],
    color:'#7c3aed',
    img:'projects/thumbs/ump-ceis-preview.webp',
    live:'https://ump-ceis-emergency-response-platfor.vercel.app/', repo:'https://github.com/letroy969/UMP-CEIS-Emergency-Response-Platform',
    badge:'Advanced Final Year Project',
  },
  {
    title:'Data Breach Insights',
    subtitle:'Cybersecurity Analytics Dashboard',
    desc:'A structured, multi-tool data analysis project examining breach incidents across industries, regions, and time — built for both technical review and executive reporting.',
    tags:['Python','Docker','SQL','Jupyter','Pandas','Plotly','Power BI','PostgreSQL'],
    color:'#ec4899',
    img:'projects/thumbs/databreach-insights-preview.webp',
    live:'https://letroy969.github.io/Databreach_insight-report/', repo:'https://github.com/letroy969/Databreach_insight-report',
    badge:'Analytics',
  },
]

/* ─── CERTIFICATES — real images from uploaded PDFs ─────────── */
const CERTS = [
  {
    name:'Microsoft Certified: Azure Fundamentals',
    provider:'Microsoft',dot:'#0078D4',year:'Apr 2026',level:'Cloud',
    verify:'https://learn.microsoft.com/en-us/users/sihledladla-1608/credentials/certification/azure-fundamentals?wt.mc_id=certnurture_eml14_email_wwl&source=docs&tab=credentials-tab',
    desc:'Earned April 26, 2026 · Certification No. T53C69-75D2E4',
    icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',
    img:'certificates/azure-fundamentals.png',
  },
  {
    name:'AWS Cloud Practitioner Essentials',
    provider:'Amazon Web Services',dot:'#FF9900',year:'Dec 2025',level:'Cloud',
    verify:'',desc:'Completed: December 03, 2025',
    icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',
    img:'certificates/aws-cloud-practitioner-essentials.jpg',
  },
  {
    name:'Google Cybersecurity Professional',
    provider:'Google / Coursera',dot:'#4285F4',year:'Dec 2025',level:'Security',
    verify:'https://coursera.org/verify/professional-cert/O6KB5NPSZ1L1',
    desc:'9 Courses · Dec 26, 2025',
    icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
    img:'certificates/google-cybersecurity-professional.jpg',
  },
  {
    name:'Junior Cybersecurity Analyst Career Path',
    provider:'Cisco Networking Academy',dot:'#1ba0d7',year:'Dec 2025',level:'Security',
    verify:'',desc:'Completed: 12 Dec 2025',
    icon:'https://cdn.simpleicons.org/cisco/1ba0d7',
    img:'certificates/junior-cybersecurity-analyst-career-path.jpg',
  },
  {
    name:'Ethical Hacker',
    provider:'Cisco Networking Academy',dot:'#1ba0d7',year:'Dec 2025',level:'Security',
    verify:'',desc:'Completed: 30 Dec 2025',
    icon:'https://cdn.simpleicons.org/cisco/1ba0d7',
    img:'certificates/ethical-hacker.jpg',
  },
  {
    name:'FNB App Academy — Full Stack Development',
    provider:'FNB / ITVarsity',dot:'#00836a',year:'Aug 2025',level:'Full Stack',
    verify:'',desc:'32 Credits · Certificate No. AOTYAA072025',
    icon:'',
    img:'certificates/fnb-app-academy-full-stack-development.jpg',
  },
  {
    name:'Network Defense',
    provider:'Cisco Networking Academy',dot:'#0066CC',year:'Dec 2025',level:'Networking',
    verify:'',desc:'Completed: 26 Dec 2025',
    icon:'https://cdn.simpleicons.org/cisco/0066CC',
    img:'certificates/network-defense.jpg',
  },
  {
    name:'Network Support and Security',
    provider:'Cisco Networking Academy',dot:'#0066CC',year:'Nov 2025',level:'Networking',
    verify:'',desc:'Completed: 27 Nov 2025',
    icon:'https://cdn.simpleicons.org/cisco/0066CC',
    img:'certificates/network-support-and-security.jpg',
  },
  {
    name:'Network Addressing & Basic Troubleshooting',
    provider:'Cisco Networking Academy',dot:'#0066CC',year:'Nov 2025',level:'Networking',
    verify:'',desc:'Completed: 27 Nov 2025',
    icon:'https://cdn.simpleicons.org/cisco/0066CC',
    img:'certificates/network-addressing-basic-troubleshooting.jpg',
  },
  {
    name:'Foundations: Data, Data, Everywhere',
    provider:'Google / Coursera',dot:'#FBBC04',year:'Dec 2025',level:'Data',
    verify:'https://coursera.org/verify/VNRV96ON2LRS',
    desc:'Authorized by Google · Dec 30, 2025',
    icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
    img:'certificates/foundations-data-data-everywhere.jpg',
  },
  {
    name:'Tools of the Trade: Linux and SQL',
    provider:'Google / Coursera',dot:'#34A853',year:'Dec 2025',level:'DevOps',
    verify:'https://coursera.org/verify/JDJA77OY5827',
    desc:'Authorized by Google · Dec 24, 2025',
    icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg',
    img:'certificates/tools-of-the-trade-linux-and-sql.jpg',
  },
  {
    name:'AI Fluency: Framework & Foundations',
    provider:'Anthropic',dot:'#D97757',year:'Jul 2026',level:'AI',
    verify:'',desc:'Certificate of Completion · July 19, 2026',
    icon:'https://cdn.simpleicons.org/anthropic/D97757',
    img:'certificates/certificate-jeqe9gsm94e6-1784465994-1.png',
  },
  {
    name:'Claude 101',
    provider:'Anthropic',dot:'#D97757',year:'Jul 2026',level:'AI',
    verify:'',desc:'Certificate of Completion · July 30, 2026',
    icon:'https://cdn.simpleicons.org/anthropic/D97757',
    img:'certificates/certificate-6dh5zkf4xg23-1785434960-1.png',
  },
]

/* ─── TECH STACK GRID (Portfolio tab) ──────────────────────── */
const STACK_GRID = [
  {name:'React',        icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',        bg:'#071520',glow:'rgba(97,218,251,.1)'},
  {name:'Next.js',      icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg',       bg:'#111111',glow:'rgba(255,255,255,.06)'},
  {name:'TypeScript',   icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',bg:'#0a1322',glow:'rgba(49,120,198,.1)'},
  {name:'JavaScript',   icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',bg:'#13120a',glow:'rgba(247,223,30,.1)'},
  {name:'Python',       icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',        bg:'#0a1220',glow:'rgba(75,139,190,.1)'},
  {name:'Java',         icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',            bg:'#130e00',glow:'rgba(237,139,0,.1)'},
  {name:'Kotlin',       icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg',        bg:'#0e0b1a',glow:'rgba(127,82,255,.1)'},
  {name:'Spring Boot',  icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',        bg:'#081308',glow:'rgba(109,179,63,.1)'},
  {name:'.NET',         icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dotnetcore/dotnetcore-original.svg',bg:'#0e0818',glow:'rgba(155,89,182,.1)'},
  {name:'AWS',          icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-plain-wordmark.svg',bg:'#130d00',glow:'rgba(255,153,0,.1)'},
  {name:'Docker',       icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',        bg:'#071422',glow:'rgba(36,150,237,.1)'},
  {name:'Azure',        icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg',          bg:'#001422',glow:'rgba(0,164,239,.1)'},
  {name:'Terraform',    icon:'https://cdn.simpleicons.org/terraform/7B42BC',bg:'#0e0818',glow:'rgba(123,66,188,.1)'},
  {name:'Linux',        icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg',           bg:'#131100',glow:'rgba(252,198,36,.1)'},
  {name:'PostgreSQL',   icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', bg:'#060c14',glow:'rgba(51,103,145,.1)'},
  {name:'MongoDB',      icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',       bg:'#071308',glow:'rgba(71,162,72,.1)'},
  {name:'GitHub Actions',icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg',bg:'#060c18',glow:'rgba(32,136,255,.1)'},
  {name:'Git',          icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',               bg:'#130400',glow:'rgba(240,80,50,.1)'},
  {name:'Pandas',       icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg',         bg:'#080914',glow:'rgba(157,187,240,.1)'},
  {name:'Jupyter',      icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jupyter/jupyter-original.svg',       bg:'#130900',glow:'rgba(243,118,38,.1)'},
  {name:'Scikit-learn', icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg',bg:'#130800',glow:'rgba(247,147,30,.1)'},
  {name:'Tailwind CSS', icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',bg:'#06100f',glow:'rgba(6,182,212,.1)'},
  {name:'Kubernetes',   icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg',    bg:'#040d1a',glow:'rgba(50,108,229,.1)'},
  {name:'C++',          icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg',bg:'#061629',glow:'rgba(0,89,156,.12)'},
  {name:'C#',           icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg',  bg:'#160a1a',glow:'rgba(155,79,150,.12)'},
  {name:'HTML',         icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',  bg:'#1a0800',glow:'rgba(227,79,38,.12)'},
  {name:'CSS',          icon:'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',    bg:'#051222',glow:'rgba(21,114,182,.12)'},
]

/* ─── CSS ───────────────────────────────────────────────────── */
const css=`
*{box-sizing:border-box;margin:0;padding:0}
body{background:${BG};color:#e2e8f0;overflow-x:hidden;font-family:'DM Sans',sans-serif}
::-webkit-scrollbar{width:3px}
::-webkit-scrollbar-track{background:${BG}}
::-webkit-scrollbar-thumb{background:${PURPLE};border-radius:2px}

@keyframes moveVertical{0%{transform:translateY(-50%)}50%{transform:translateY(50%)}100%{transform:translateY(-50%)}}
@keyframes moveInCircle{0%{transform:rotate(0deg)}50%{transform:rotate(180deg)}100%{transform:rotate(360deg)}}
@keyframes moveHorizontal{0%{transform:translateX(-50%) translateY(-10%)}50%{transform:translateX(50%) translateY(10%)}100%{transform:translateX(-50%) translateY(-10%)}}
@keyframes orbitPulse{0%,100%{opacity:.45;transform:scale(1)}50%{opacity:.82;transform:scale(1.05)}}
@keyframes chatSlide{from{opacity:0;transform:translateY(16px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes msgIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes dotBounce{0%,80%,100%{transform:translateY(0)}40%{transform:translateY(-5px)}}
@keyframes star-btn{0%{offset-distance:0%}100%{offset-distance:100%}}
@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:translateY(0)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes imgLoad{from{opacity:0}to{opacity:1}}

/* reveal */
.reveal{opacity:0;transform:translateY(36px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.reveal.visible{opacity:1;transform:none}
.reveal-left{opacity:0;transform:translateX(-36px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.reveal-left.visible{opacity:1;transform:none}
.reveal-right{opacity:0;transform:translateX(36px);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.reveal-right.visible{opacity:1;transform:none}
.reveal-scale{opacity:0;transform:scale(.93);transition:opacity .7s cubic-bezier(.22,1,.36,1),transform .7s cubic-bezier(.22,1,.36,1)}
.reveal-scale.visible{opacity:1;transform:scale(1)}
.d1{transition-delay:.05s}.d2{transition-delay:.13s}.d3{transition-delay:.21s}
.d4{transition-delay:.29s}.d5{transition-delay:.37s}.d6{transition-delay:.45s}

/* nav */
.nl{transition:color .2s;cursor:pointer;background:none;border:none;font-family:inherit;font-size:14px}
.nl:hover{color:${PURPLE}!important}
@keyframes fadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
.mobileMenu{animation:fadeUp .22s ease forwards}
.hbr{transition:all .22s;cursor:pointer;background:none;border:none}

/* star button */
.sbtn{position:relative;overflow:hidden;isolation:isolate;border-radius:12px;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;font-family:inherit;font-size:14px;font-weight:500;cursor:pointer;transition:all .22s;border:none}
.sbtn:hover{transform:translateY(-2px)}.sbtn:active{transform:scale(.97)}
.sbtn-txt{position:relative;z-index:2;display:flex;align-items:center;gap:6px}

/* liquid glass */
.lg-wrap{transition:all .35s cubic-bezier(.175,.885,.32,1.4);cursor:pointer;display:inline-flex}
.lg-wrap:hover{transform:scale(1.05) translateY(-2px)}.lg-wrap:active{transform:scale(.97)}
.lg-inner{position:relative;display:inline-flex;overflow:hidden;border-radius:12px}
.lg-blur{position:absolute;inset:0;border-radius:inherit;backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);filter:url(#gd);z-index:0}
.lg-tint{position:absolute;inset:0;border-radius:inherit;z-index:1}
.lg-edge{position:absolute;inset:0;border-radius:inherit;z-index:2}
.lg-cnt{position:relative;z-index:3;display:flex;align-items:center;gap:8px;padding:12px 26px;color:#fff;font-size:14px;font-weight:500;font-family:inherit;white-space:nowrap}

/* sphere */
.sph-host{border-radius:50%;overflow:hidden;
  -webkit-mask-image:radial-gradient(circle at center,black 38%,rgba(0,0,0,.72) 54%,transparent 70%);
  mask-image:radial-gradient(circle at center,black 38%,rgba(0,0,0,.72) 54%,transparent 70%)}
.tbadge{position:absolute;display:flex;flex-direction:column;align-items:center;gap:4px;pointer-events:none;transition:opacity .08s,transform .08s}
.tbadge-icon{border-radius:50%;display:flex;align-items:center;justify-content:center}
.tbadge-label{font-size:8.5px;font-weight:700;letter-spacing:.07em;text-transform:uppercase;
  text-shadow:0 1px 10px rgba(0,0,0,1),0 0 20px rgba(0,0,0,.8);
  white-space:nowrap;font-family:'Syne',sans-serif;
  background:rgba(0,0,0,.55);padding:2px 6px;border-radius:100px;
  backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}

/* cards */
.pjc{cursor:pointer}
.pjc:hover .proj-img{transform:scale(1.06)}

/* ── Liquid glass surfaces (portfolio showcase) ── */
.lgx{position:relative;isolation:isolate;border-radius:20px;--mx:50%;--my:0%;
  background:linear-gradient(140deg,rgba(255,255,255,.085) 0%,rgba(255,255,255,.025) 42%,rgba(124,58,237,.06) 100%);
  backdrop-filter:blur(20px) saturate(170%);-webkit-backdrop-filter:blur(20px) saturate(170%);
  border:1px solid rgba(255,255,255,.11);
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.2),inset -1px -1px 0 rgba(255,255,255,.04),0 10px 40px rgba(0,0,0,.35);
  transform:perspective(1000px) rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg)) translateY(var(--ty,0px)) scale(var(--s,1));
  transition:transform .55s cubic-bezier(.22,1,.36,1),box-shadow .35s,border-color .35s;contain:layout style}
.lgx:hover{will-change:transform}
/* small grid cards: no live backdrop blur (40+ blurred layers over an animated bg is the main jank source) */
.tic.lgx,.crc.lgx{backdrop-filter:none;-webkit-backdrop-filter:none;background-color:rgba(14,11,30,.82)}
@media(max-width:768px),(hover:none){.lgx{backdrop-filter:none;-webkit-backdrop-filter:none;background-color:rgba(14,11,30,.86)}}
.lgx::before{content:'';position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:5;
  background:radial-gradient(380px circle at var(--mx) var(--my),rgba(255,255,255,.16),transparent 45%);
  opacity:0;transition:opacity .35s;mix-blend-mode:screen}
.lgx::after{content:'';position:absolute;inset:0;border-radius:inherit;padding:1px;pointer-events:none;z-index:6;
  background:radial-gradient(240px circle at var(--mx) var(--my),rgba(221,214,254,.95),rgba(124,58,237,.35) 40%,transparent 72%);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;
  mask:linear-gradient(#000 0 0) content-box exclude,linear-gradient(#000 0 0);
  opacity:0;transition:opacity .35s}
.lgx:hover,.lgx:focus-visible{--ty:-6px;border-color:rgba(255,255,255,.2);outline:none;
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.28),inset -1px -1px 0 rgba(255,255,255,.06),0 24px 60px rgba(0,0,0,.5),0 0 44px rgba(124,58,237,.2)}
.lgx:hover::before,.lgx:hover::after,.lgx:focus-visible::after{opacity:1}
.lgx.moving{transition:transform .15s linear,box-shadow .35s,border-color .35s}

.glass-btn{backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);background:rgba(255,255,255,.04)!important;
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.14);transition:all .25s cubic-bezier(.22,1,.36,1)!important}
.glass-btn:hover{background:rgba(124,58,237,.22)!important;border-color:rgba(196,181,253,.45)!important;color:#fff!important;transform:translateY(-2px)}

/* glass segmented tabs */
.lg-tabs{position:relative;display:grid;grid-template-columns:repeat(3,1fr);padding:6px;border-radius:18px;
  background:linear-gradient(140deg,rgba(255,255,255,.07),rgba(255,255,255,.02));
  backdrop-filter:blur(22px) saturate(170%);-webkit-backdrop-filter:blur(22px) saturate(170%);
  border:1px solid rgba(255,255,255,.1);box-shadow:inset 1px 1px 0 rgba(255,255,255,.18),0 12px 40px rgba(0,0,0,.35)}
.lg-tabs-ind{position:absolute;top:6px;bottom:6px;left:6px;width:calc((100% - 12px)/3);border-radius:13px;pointer-events:none;
  background:linear-gradient(140deg,rgba(167,139,250,.38),rgba(124,58,237,.22) 55%,rgba(6,182,212,.14));
  border:1px solid rgba(221,214,254,.35);
  box-shadow:inset 1px 1px 1px rgba(255,255,255,.4),inset -1px -1px 1px rgba(255,255,255,.08),0 6px 26px rgba(124,58,237,.35);
  transition:transform .55s cubic-bezier(.34,1.45,.5,1)}
.lg-tab{position:relative;z-index:1;display:flex;align-items:center;justify-content:center;gap:8px;padding:15px 10px;
  background:none;border:none;cursor:pointer;font-family:'Syne',sans-serif;font-size:14px;color:rgba(255,255,255,.45);transition:color .25s}
.lg-tab:hover{color:rgba(255,255,255,.8)}
.lg-tab.on{color:#fff;font-weight:700}
.lg-tab:focus-visible{outline:2px solid rgba(196,181,253,.7);outline-offset:-4px;border-radius:12px}
.lg-count{font-size:10.5px;font-weight:700;padding:2px 8px;border-radius:100px;background:rgba(255,255,255,.08);color:rgba(255,255,255,.6);transition:all .25s}
.lg-tab.on .lg-count{background:rgba(255,255,255,.2);color:#fff}

.lg-chip{display:inline-flex;align-items:center;gap:7px;padding:8px 15px;border-radius:100px;cursor:pointer;font-size:12.5px;
  color:rgba(255,255,255,.6);background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);
  backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 1px 1px 0 rgba(255,255,255,.1);
  transition:all .3s cubic-bezier(.22,1,.36,1);font-family:inherit}
.lg-chip:hover{color:#fff;border-color:rgba(255,255,255,.22);transform:translateY(-1px)}
.lg-chip.on{color:#fff;background:linear-gradient(140deg,rgba(167,139,250,.32),rgba(124,58,237,.18));border-color:rgba(221,214,254,.4);
  box-shadow:inset 1px 1px 1px rgba(255,255,255,.35),0 4px 18px rgba(124,58,237,.3)}
.lg-chip i{font-style:normal;font-size:10.5px;opacity:.65}

.lg-search{display:flex;align-items:center;gap:10px;padding:0 16px;height:46px;border-radius:14px;width:100%;max-width:420px;
  background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.11);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.14);transition:border-color .25s,box-shadow .25s}
.lg-search:focus-within{border-color:rgba(196,181,253,.5);box-shadow:inset 1px 1px 0 rgba(255,255,255,.2),0 0 0 4px rgba(124,58,237,.15)}
.lg-search input{flex:1;background:none;border:none;outline:none;color:#fff;font-size:14px;font-family:inherit}
.lg-search input::placeholder{color:rgba(255,255,255,.35)}

/* ── Contact: liquid glass ── */
.lg-status{display:flex;flex-wrap:wrap;justify-content:center;gap:8px 18px;margin:0 auto 26px;padding:10px 18px;width:fit-content;max-width:100%;
  border-radius:100px;font-size:12.5px;color:rgba(255,255,255,.62);background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.1);
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.12)}
.lg-status span{display:inline-flex;align-items:center;gap:7px}
@keyframes livePulse{0%{box-shadow:0 0 0 0 rgba(52,211,153,.55)}70%{box-shadow:0 0 0 8px rgba(52,211,153,0)}100%{box-shadow:0 0 0 0 rgba(52,211,153,0)}}
.lg-live{width:8px;height:8px;border-radius:50%;background:#34d399;display:inline-block;animation:livePulse 2s infinite}
.contact-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:18px;align-items:start}
.contact-links{display:grid;gap:12px}
.lg-link{display:flex;align-items:center;gap:13px;padding:15px 16px;border-radius:16px;text-decoration:none;color:inherit}
.lg-link-ic{width:40px;height:40px;border-radius:12px;display:flex;align-items:center;justify-content:center;flex-shrink:0;color:var(--c);
  background:color-mix(in srgb,var(--c) 14%,transparent);border:1px solid color-mix(in srgb,var(--c) 35%,transparent);
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.18);transition:transform .35s cubic-bezier(.34,1.45,.5,1)}
.lg-link:hover .lg-link-ic{transform:scale(1.1) rotate(-6deg)}
.lg-link-l{display:block;font-size:10.5px;color:rgba(255,255,255,.4);letter-spacing:.08em;text-transform:uppercase;margin-bottom:2px}
.lg-link-v{display:block;font-size:13.5px;color:rgba(255,255,255,.85);font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.lg-link-arrow{color:rgba(255,255,255,.3);flex-shrink:0;transition:transform .3s,color .3s}
.lg-link:hover .lg-link-arrow{transform:translateX(4px);color:#fff}
.lg-copy{flex-shrink:0;font-size:11.5px;font-weight:600;padding:6px 12px;border-radius:100px;cursor:pointer;font-family:inherit;color:#fff;
  background:rgba(167,139,250,.18);border:1px solid rgba(196,181,253,.35);transition:all .25s;position:relative;z-index:7}
.lg-copy:hover{background:rgba(167,139,250,.32)}
.lg-copy.done{background:rgba(52,211,153,.2);border-color:rgba(52,211,153,.5);color:#a7f3d0}
.lg-form{padding:26px 26px 20px;border-radius:22px;display:block}
.lg-form:hover{--ty:0px}
.lg-topics{display:flex;flex-wrap:wrap;gap:7px}
.lg-topics .lg-chip{padding:6px 13px;font-size:12px}
.contact-row{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.lg-field{display:flex;align-items:center;gap:11px;padding:0 14px;border-radius:12px;color:rgba(255,255,255,.35);cursor:text;
  background:rgba(255,255,255,.045);border:1px solid rgba(255,255,255,.1);box-shadow:inset 1px 1px 0 rgba(255,255,255,.08);
  transition:border-color .25s,box-shadow .25s,color .25s}
.lg-field:focus-within{border-color:rgba(196,181,253,.55);color:#c4b5fd;box-shadow:inset 1px 1px 0 rgba(255,255,255,.14),0 0 0 4px rgba(124,58,237,.16)}
.lg-field.ok{border-color:rgba(52,211,153,.35)}
.lg-field.bad{border-color:rgba(244,114,182,.6);color:#f9a8d4}
.lg-field input,.lg-field textarea{flex:1;min-width:0;background:transparent;border:none;outline:none;padding:13px 0;font-size:14px;color:#e2e8f0;font-family:inherit}
.lg-field input::placeholder,.lg-field textarea::placeholder{color:rgba(255,255,255,.3)}
.lg-area{align-items:flex-start;padding:12px 14px}
.lg-area textarea{padding:0;resize:vertical;min-height:110px;line-height:1.6}
.lg-okdot{font-size:11px;color:#34d399}
.lg-err{font-size:11.5px;color:#f9a8d4;margin-top:5px;min-height:0}
.lg-send{width:100%;display:flex;align-items:center;justify-content:center;gap:8px;padding:14px 22px;border-radius:13px;cursor:pointer;
  font-family:'Syne',sans-serif;font-weight:700;font-size:14.5px;color:rgba(255,255,255,.75);
  background:linear-gradient(140deg,rgba(167,139,250,.22),rgba(124,58,237,.14));border:1px solid rgba(196,181,253,.25);
  box-shadow:inset 1px 1px 1px rgba(255,255,255,.22);transition:all .35s cubic-bezier(.22,1,.36,1)}
.lg-send.ready{color:#fff;background:linear-gradient(140deg,rgba(167,139,250,.55),rgba(124,58,237,.45) 55%,rgba(6,182,212,.3));
  border-color:rgba(221,214,254,.5);box-shadow:inset 1px 1px 1px rgba(255,255,255,.45),0 10px 30px rgba(124,58,237,.4)}
.lg-send:hover{transform:translateY(-2px)}
.lg-send:active{transform:scale(.98)}
.lg-send:focus-visible,.lg-copy:focus-visible,.lg-chip:focus-visible,.lg-link:focus-visible{outline:2px solid rgba(196,181,253,.8);outline-offset:2px}
@keyframes donePop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.12)}100%{transform:scale(1);opacity:1}}
.lg-done{width:62px;height:62px;margin:0 auto 16px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;color:#a7f3d0;
  background:rgba(52,211,153,.16);border:1px solid rgba(52,211,153,.45);box-shadow:inset 1px 1px 1px rgba(255,255,255,.3),0 0 40px rgba(52,211,153,.25);
  animation:donePop .6s cubic-bezier(.34,1.45,.5,1) both}
@media(max-width:820px){.contact-grid{grid-template-columns:1fr}}
@media(max-width:480px){.contact-row{grid-template-columns:1fr}.lg-form{padding:20px 16px 16px}.lg-status{border-radius:16px}}
@media(prefers-reduced-motion:reduce){.lg-live,.lg-done{animation:none}}
/* ── About: liquid glass ── */
.about-grid{display:grid;grid-template-columns:minmax(0,.82fr) minmax(0,1.18fr);gap:20px;align-items:stretch;margin-bottom:20px}
.about-card{height:100%;padding:30px 26px 26px;display:flex;flex-direction:column;align-items:flex-start;border-radius:24px}
.about-mono{position:relative;width:84px;height:84px;border-radius:26px;margin-bottom:18px;display:flex;align-items:center;justify-content:center;
  background:linear-gradient(140deg,rgba(167,139,250,.5),rgba(124,58,237,.3) 55%,rgba(6,182,212,.3));
  border:1px solid rgba(221,214,254,.45);box-shadow:inset 1px 1px 1px rgba(255,255,255,.5),0 12px 34px rgba(124,58,237,.4)}
.about-mono::after{content:'';position:absolute;inset:-7px;border-radius:31px;border:1px dashed rgba(196,181,253,.35);animation:monoSpin 18s linear infinite}
@keyframes monoSpin{to{transform:rotate(360deg)}}
.about-mono span{font-family:'Syne',sans-serif;font-weight:800;font-size:30px;color:#fff;letter-spacing:-.02em}
.about-cred{width:100%;display:flex;gap:13px;align-items:center;padding:14px 15px;border-radius:16px;margin-bottom:18px;
  background:linear-gradient(140deg,rgba(245,158,11,.16),rgba(245,158,11,.04));border:1px solid rgba(251,191,36,.35);
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.18)}
.about-cred-ic{width:42px;height:42px;border-radius:12px;flex-shrink:0;display:flex;align-items:center;justify-content:center;color:#fbbf24;
  background:rgba(245,158,11,.16);border:1px solid rgba(251,191,36,.4)}
.about-cred-k{display:block;font-family:'Syne',sans-serif;font-weight:800;font-size:14.5px;color:#fde68a}
.about-cred-v{display:block;font-size:13px;color:rgba(255,255,255,.85);margin-top:2px}
.about-cred-s{display:block;font-size:11.5px;color:rgba(255,255,255,.45);margin-top:1px}
.about-facts{list-style:none;display:flex;flex-direction:column;gap:10px;margin:0 0 22px;padding:0;font-size:13px;color:rgba(255,255,255,.62)}
.about-facts li{display:flex;align-items:center;gap:10px}
.about-facts li svg{color:#a78bfa;flex-shrink:0}
.about-facts .lg-live{margin:0 3px}
.about-pills{display:flex;flex-wrap:wrap;gap:7px;margin-bottom:24px}
.about-pills span{font-size:12px;padding:5px 12px;border-radius:100px;color:rgba(255,255,255,.75);background:rgba(255,255,255,.05);
  border:1px solid rgba(255,255,255,.12);box-shadow:inset 1px 1px 0 rgba(255,255,255,.1);transition:all .25s}
.about-pills span:hover{color:#fff;border-color:rgba(196,181,253,.45);background:rgba(124,58,237,.18);transform:translateY(-1px)}
.about-actions{margin-top:auto;width:100%;display:grid;grid-template-columns:1fr 1fr;gap:10px}
.about-actions .lg-send{padding:12px 14px;font-size:13.5px;white-space:nowrap}
@media(max-width:420px){.about-actions{grid-template-columns:1fr}}
.about-main{display:flex;flex-direction:column;gap:16px;min-width:0}
.about-copy{padding:28px 30px;border-radius:24px}
.about-copy p{font-size:15.5px;color:rgba(255,255,255,.68);line-height:1.85;font-weight:300;margin:0 0 1.1em}
.about-copy p:last-child{margin-bottom:0}
.about-copy p.about-lead{font-size:17.5px;color:rgba(255,255,255,.92);font-weight:400;line-height:1.7}
.about-focus{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.about-tile{display:flex;align-items:center;gap:12px;padding:15px 16px;border-radius:18px}
.about-tile-ic{width:40px;height:40px;border-radius:12px;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;color:var(--c);
  background:color-mix(in srgb,var(--c) 15%,transparent);border:1px solid color-mix(in srgb,var(--c) 38%,transparent);
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.18);transition:transform .4s cubic-bezier(.34,1.45,.5,1)}
.about-tile:hover .about-tile-ic,.about-stat:hover .about-tile-ic{transform:scale(1.12) rotate(-6deg)}
.about-tile-t{display:block;font-family:'Syne',sans-serif;font-weight:700;font-size:14px;color:#fff}
.about-tile-s{display:block;font-size:12px;color:rgba(255,255,255,.48);margin-top:2px;line-height:1.4}
.about-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}
.about-stat{width:100%;display:flex;flex-direction:column;align-items:stretch;text-align:left;padding:20px 20px 18px;border-radius:20px;cursor:pointer;
  font-family:inherit;color:inherit}
.about-stat-l{font-size:11px;letter-spacing:.09em;text-transform:uppercase;color:rgba(255,255,255,.5);margin-bottom:4px}
.about-stat-s{font-size:12.5px;color:rgba(255,255,255,.32)}
.about-stat-cta{display:inline-flex;align-items:center;gap:6px;margin-top:14px;font-size:12px;font-weight:600;color:var(--c);
  opacity:.65;transition:opacity .3s,gap .3s}
.about-stat:hover .about-stat-cta,.about-stat:focus-visible .about-stat-cta{opacity:1;gap:10px}
.about-stat:focus-visible{outline:2px solid rgba(196,181,253,.8);outline-offset:2px}
@media(max-width:960px){.about-grid{grid-template-columns:1fr}.about-stats{grid-template-columns:repeat(2,1fr)!important}}
@media(max-width:520px){.about-focus{grid-template-columns:1fr}.about-copy{padding:22px 18px}.about-card{padding:24px 18px 20px}
  .about-copy p.about-lead{font-size:16px}.about-stats{gap:10px!important}.about-stat{padding:16px 14px}}
@media(prefers-reduced-motion:reduce){.about-mono::after{animation:none}}
@keyframes panelIn{from{opacity:0;transform:translateY(16px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}
.tab-panel{animation:panelIn .55s cubic-bezier(.22,1,.36,1) both}
@keyframes ticIn{from{opacity:0;transform:translateY(16px) scale(.94)}to{opacity:1;transform:none}}
.tic-wrap{animation:ticIn .6s cubic-bezier(.22,1,.36,1) both}
@media(prefers-reduced-motion:reduce){
  .lgx,.lg-tabs-ind,.tab-panel,.tic-wrap{transition:none!important;animation:none!important}
}
.proj-img{transition:transform .5s cubic-bezier(.22,1,.36,1);width:100%;height:100%;object-fit:cover}
.stc{transition:all .25s;cursor:pointer}
.stc:hover{border-color:rgba(124,58,237,.35)!important;transform:translateY(-5px);background:rgba(124,58,237,.05)!important}
.crc{cursor:pointer}
.crc:hover img{transform:scale(1.05)}
.crc:hover .cert-hover-overlay{opacity:1!important;background:rgba(0,0,0,.35)!important}
.pill{transition:all .2s}
.pill:hover{background:rgba(124,58,237,.15)!important;border-color:rgba(124,58,237,.3)!important}
.soc{transition:all .2s;cursor:pointer}
.soc:hover{background:rgba(124,58,237,.18)!important;border-color:rgba(124,58,237,.45)!important;transform:translateY(-3px)}

/* tech icon grid */
/* ── Tech icon card — full implementation per user spec ── */
@keyframes stackIn{to{opacity:1;transform:translateY(0) scale(1)}}
.tic{cursor:default}
.tic:hover{--s:1.03}
.tic img{
  width:58px;height:58px;
  object-fit:contain;
  display:block;
  margin:auto;
  opacity:.95;
  transition:transform .35s cubic-bezier(.22,1,.36,1), filter .35s;
  will-change:transform;
  position:relative;z-index:1;
}
.tic:hover img{
  transform:scale(1.12) translateY(-2px);
  filter:drop-shadow(0 0 18px rgba(255,255,255,.35));
}

/* dotted wave */
/* chat */
/* ── MOBILE RESPONSIVE ─────────────────────────────── */
@media(max-width:768px){
  /* Nav */
  nav{padding:0 4vw!important;height:58px!important}

  /* Sections */
  #home,#about,#timeline,#techstack,#portfolio,#contact{padding:80px 5vw 50px!important;min-height:auto!important}
  #home{padding-top:72px!important;justify-content:flex-start!important}

  /* Typography */
  h1{font-size:clamp(36px,10vw,56px)!important}
  h2{font-size:clamp(26px,7vw,38px)!important}

  /* Hero layout */
  .hero-content{max-width:100%!important}

  /* Grid layouts — single column on mobile */
  .stats-grid{grid-template-columns:1fr!important;gap:12px!important}
  .proj-grid{grid-template-columns:1fr!important}
  .cert-grid{grid-template-columns:1fr!important}
  .stack-grid{grid-template-columns:repeat(3,1fr)!important}

  /* Sphere */
  .sphere-wrap{width:min(320px,88vw)!important;height:min(320px,88vw)!important;overflow:visible!important}
  /* JARVIS HUD — hide on mobile, home goes back to column */
  .hud-wrap{display:none!important}
  #home{flex-direction:column!important;justify-content:center!important}

  /* Buttons */
  .lg-wrap{width:100%!important}
  .lg-inner{width:100%!important;justify-content:center!important}
  .btns-row{flex-direction:column!important;gap:10px!important;width:100%!important}

  /* Contact grid */
  .contact-links{grid-template-columns:1fr!important}

  /* Timeline */
  .timeline-shell{padding:24px 16px!important;border-radius:22px!important}
  .timeline-item{grid-template-columns:78px 28px 1fr!important}
  .timeline-date{padding-right:12px!important;font-size:11px!important}
  .timeline-title{font-size:18px!important}
  .timeline-card{padding-bottom:38px!important}
  .timeline-desc{font-size:13.5px!important;line-height:1.7!important}

  /* Chat */
  .chat-panel{width:calc(100vw - 32px)!important;right:16px!important;bottom:82px!important}

  /* Tab bar */
  .tab-bar button{padding:12px 6px!important;font-size:12px!important;gap:6px!important}
  .tab-bar .lg-count{display:none}

  /* Typing slogan */
  .typing-p{min-height:64px!important;font-size:15px!important}

  /* Role containers */
  .role-row{flex-direction:column!important;align-items:flex-start!important;gap:8px!important}

  /* Social row */
  .soc-row{gap:8px!important}

  /* Info chips */
  .chip-row{flex-direction:column!important;align-items:flex-start!important;gap:8px!important}
}

@media(max-width:480px){
  /* Very small phones */
  h1{font-size:clamp(32px,9vw,42px)!important}
  .lg-cnt{padding:11px 18px!important;font-size:13px!important}
  .tbadge-label{display:none!important}
  .tbadge-icon{width:32px!important;height:32px!important;font-size:8px!important}
  .sphere-wrap{width:min(280px,86vw)!important;height:min(280px,86vw)!important;overflow:visible!important}
  .stack-grid{grid-template-columns:repeat(3,1fr)!important}
}

@media(min-width:769px) and (max-width:1024px){
  /* Tablet */
  .proj-grid{grid-template-columns:repeat(2,1fr)!important}
  .cert-grid{grid-template-columns:repeat(2,1fr)!important}
  .stack-grid{grid-template-columns:repeat(4,1fr)!important}
  .sphere-wrap{width:min(420px,50vw)!important;height:min(420px,50vw)!important;overflow:visible!important}
}

.chat-wrap{animation:chatSlide .28s cubic-bezier(.22,1,.36,1) forwards}
.chat-msg{animation:msgIn .22s ease forwards}
.ci{background:transparent;border:none;outline:none;width:100%;font-family:inherit;font-size:14px;color:#e2e8f0}
.ci::placeholder{color:rgba(255,255,255,.28)}
.db1{animation:dotBounce 1.2s 0s infinite;display:inline-block}
.db2{animation:dotBounce 1.2s .2s infinite;display:inline-block}
.db3{animation:dotBounce 1.2s .4s infinite;display:inline-block}

/* badge */
.proj-badge{font-family:'Syne',sans-serif;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;padding:5px 12px;border-radius:100px;
  backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.28);
  box-shadow:inset 1px 1px 0 rgba(255,255,255,.35),0 4px 16px rgba(0,0,0,.35);z-index:2}
.timeline-shell{
  max-width:1040px;
  margin:0 auto;
  width:100%;
  background:linear-gradient(180deg,rgba(12,16,30,.92),rgba(7,10,20,.96));
  border-radius:30px;
  border:1px solid rgba(255,255,255,.08);
  box-shadow:0 28px 100px rgba(0,0,0,.34);
  padding:40px clamp(20px,4vw,44px);
}
.timeline-item{
  position:relative;
  display:grid;
  grid-template-columns:110px 40px 1fr;
  gap:0;
}
.timeline-date{
  text-align:right;
  padding-right:24px;
  padding-top:2px;
  font-family:'JetBrains Mono',monospace;
  font-size:13px;
  color:rgba(255,255,255,.42);
}
.timeline-date.highlight{color:#fff;font-weight:700}
.timeline-axis-col{
  position:relative;
  display:flex;
  flex-direction:column;
  align-items:center;
}
.timeline-axis-top,.timeline-axis-bottom{
  position:absolute;
  width:1px;
  background:rgba(255,255,255,.18);
}
.timeline-axis-top{top:0;height:24px}
.timeline-axis-bottom{top:36px;height:calc(100% - 36px)}
.timeline-node{
  position:relative;
  z-index:1;
  width:12px;
  height:12px;
  border-radius:999px;
  border:2px solid rgba(255,255,255,.32);
  background:#0b1020;
}
.timeline-node.highlight{
  background:#fff;
  border-color:#fff;
  box-shadow:0 0 0 8px rgba(255,255,255,.05);
}
.timeline-node.highlight::after{
  content:'';
  position:absolute;
  inset:-2px;
  border-radius:999px;
  background:#fff;
  animation:pulse 2s ease-in-out infinite;
  opacity:.16;
}
.timeline-card{
  padding-bottom:54px;
  transition:transform .2s cubic-bezier(.25,.46,.45,.94);
}
.timeline-card:hover{transform:translateX(2px)}
.timeline-title-row{
  display:flex;
  align-items:flex-start;
  gap:12px;
  margin-bottom:10px;
}
.timeline-icon{
  width:16px;
  height:16px;
  margin-top:3px;
  color:rgba(255,255,255,.45);
  flex-shrink:0;
}
.timeline-title{
  margin:0;
  font-size:clamp(20px,2vw,25px);
  line-height:1.2;
  font-weight:700;
  color:#fff;
  letter-spacing:-.02em;
}
.timeline-desc{
  margin:0 0 14px;
  max-width:640px;
  color:rgba(255,255,255,.62);
  font-size:14.5px;
  line-height:1.8;
}
.timeline-modules-label{
  margin:0 0 8px;
  font-family:'JetBrains Mono',monospace;
  font-size:11px;
  letter-spacing:.24em;
  text-transform:uppercase;
  color:rgba(255,255,255,.35);
}
.timeline-modules{
  display:flex;
  flex-wrap:wrap;
  gap:8px;
  margin:0 0 16px;
  padding:0;
  list-style:none;
}
.timeline-modules li{
  border:1px solid rgba(255,255,255,.1);
  background:rgba(255,255,255,.04);
  color:rgba(255,255,255,.66);
  padding:6px 10px;
  font-size:12px;
  border-radius:999px;
}
.timeline-badge{
  display:inline-flex;
  align-items:center;
  padding:4px 8px;
  border:1px solid rgba(255,255,255,.18);
  color:rgba(255,255,255,.78);
  font-size:11px;
  font-weight:600;
  letter-spacing:.06em;
  text-transform:uppercase;
}
`

/* ─── GLASS / GRADIENT SVGs ─────────────────────────────────── */
function GlassFilter(){
  return(
    <svg style={{display:'none',position:'absolute'}}>
      <defs>
        <filter id="gd" x="0%" y="0%" width="100%" height="100%" filterUnits="objectBoundingBox">
          <feTurbulence type="fractalNoise" baseFrequency="0.001 0.005" numOctaves="1" seed="17" result="t"/>
          <feComponentTransfer in="t" result="m">
            <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5"/>
            <feFuncG type="gamma" amplitude="0" exponent="1" offset="0"/>
            <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5"/>
          </feComponentTransfer>
          <feGaussianBlur in="t" stdDeviation="3" result="s"/>
          <feSpecularLighting in="s" surfaceScale="5" specularConstant="1" specularExponent="100" lightingColor="white" result="sl">
            <fePointLight x="-200" y="-200" z="300"/>
          </feSpecularLighting>
          <feComposite in="sl" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" result="li"/>
          <feDisplacementMap in="SourceGraphic" in2="s" scale="110" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <filter id="blurMe">
          <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur"/>
          <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -8" result="goo"/>
          <feBlend in="SourceGraphic" in2="goo"/>
        </filter>
      </defs>
    </svg>
  )
}

function GradientBG(){
  const blobs=[
    {bg:'18,113,255',  anim:'moveVertical 30s ease infinite',     orig:'center center',                   op:0.16},
    {bg:'124,58,237',  anim:'moveInCircle 20s reverse infinite',  orig:'calc(50% - 360px)',               op:0.20},
    {bg:'6,182,212',   anim:'moveInCircle 40s linear infinite',   orig:'calc(50% + 360px)',               op:0.13},
    {bg:'236,72,153',  anim:'moveHorizontal 40s ease infinite',   orig:'calc(50% - 200px)',               op:0.11},
    {bg:'99,36,197',   anim:'moveInCircle 20s ease infinite',     orig:'calc(50% - 800px) calc(50% + 800px)', op:0.16},
  ]
  return(
    <div style={{position:'fixed',inset:0,zIndex:0,overflow:'hidden',pointerEvents:'none'}}>
      <div style={{position:'absolute',inset:0,background:'linear-gradient(145deg,#03020c 0%,#0b0318 50%,#020409 100%)'}}/>
      <div style={{position:'absolute',inset:0,filter:'url(#blurMe) blur(55px)'}}>
        {blobs.map((b,i)=>(
          <div key={i} style={{position:'absolute',width:'80%',height:'80%',
            top:'calc(50% - 40%)',left:'calc(50% - 40%)',
            background:`radial-gradient(circle at center,rgba(${b.bg},.65) 0%,rgba(${b.bg},0) 52%) no-repeat`,
            mixBlendMode:'screen',transformOrigin:b.orig,animation:b.anim,opacity:b.op}}/>
        ))}
      </div>
    </div>
  )
}

/* ─── LIQUID GLASS BUTTON ───────────────────────────────────── */
function LiquidBtn({children,onClick,primary=false}){
  return(
    <div className="lg-wrap" onClick={onClick}>
      <div className="lg-inner">
        <div className="lg-blur"/>
        <div className="lg-tint" style={{background:primary?'rgba(124,58,237,.45)':'rgba(255,255,255,.04)'}}/>
        <div className="lg-edge" style={{
          boxShadow:primary?'inset 2px 2px 2px rgba(255,255,255,.28),inset -1px -1px 1px rgba(255,255,255,.1),0 0 28px rgba(124,58,237,.3)':'inset 1px 1px 1px rgba(255,255,255,.18),inset -1px -1px 1px rgba(255,255,255,.06)',
          border:`1px solid ${primary?'rgba(168,85,247,.42)':'rgba(255,255,255,.09)'}`}}/>
        <div className="lg-cnt">{children}</div>
      </div>
    </div>
  )
}

/* ─── STAR BUTTON ───────────────────────────────────────────── */
function StarBtn({children,onClick,color=PURPLE,light='#e2d9ff',style={}}){
  const ref=useRef(null)
  useEffect(()=>{
    if(!ref.current) return
    ref.current.style.setProperty('--path',`path('M 0 0 H ${ref.current.offsetWidth} V ${ref.current.offsetHeight} H 0 V 0')`)
  },[])
  return(
    <button ref={ref} className="sbtn" onClick={onClick}
      style={{background:color,color:'#fff',padding:'11px 22px',boxShadow:'none','--path':`path('M 0 0 H 160 V 42 H 0 V 0')`,...style}}>
      <span className="sbtn-txt">{children}</span>
    </button>
  )
}
function StarOutlineBtn({children,onClick,style={}}){
  const ref=useRef(null)
  useEffect(()=>{
    if(!ref.current) return
    ref.current.style.setProperty('--path',`path('M 0 0 H ${ref.current.offsetWidth} V ${ref.current.offsetHeight} H 0 V 0')`)
  },[])
  return(
    <button ref={ref} className="sbtn" onClick={onClick}
      style={{background:'transparent',color:'rgba(255,255,255,.78)',border:`1px solid ${BORDER}`,padding:'11px 22px','--path':`path('M 0 0 H 160 V 42 H 0 V 0')`,...style}}>
      <span className="sbtn-txt">{children}</span>
    </button>
  )
}

/* ─── DOTTED WAVE ───────────────────────────────────────────── */
function DottedWave(){
  const ref=useRef(null),raf=useRef(null)
  useEffect(()=>{
    const cv=ref.current; if(!cv) return
    const ctx=cv.getContext('2d')
    let t=0
    const resize=()=>{cv.width=cv.offsetWidth||900;cv.height=cv.offsetHeight||380}
    resize();window.addEventListener('resize',resize)
    const draw=()=>{
      const W=cv.width,H=cv.height
      ctx.clearRect(0,0,W,H)
      const COLS=44,ROWS=14,dx=W/COLS,dy=H/ROWS
      for(let r=0;r<ROWS;r++){
        for(let c=0;c<COLS;c++){
          const wave=Math.sin((c/COLS*9+t)*1.1)*10+Math.sin((r/ROWS*7+t*.75)*1.3)*7
          const x=c*dx+dx/2,y=r*dy+dy/2+wave
          const ef=Math.abs(c-COLS/2)/(COLS/2),rf=r/ROWS
          const op=(1-ef*.75)*(0.07+rf*.42)*.48
          ctx.beginPath();ctx.arc(x,y,1.1+rf*.65,0,Math.PI*2)
          ctx.fillStyle=`rgba(124,58,237,${op})`;ctx.fill()
        }
      }
      t+=0.036;raf.current=requestAnimationFrame(draw)
    }
    draw()
    return()=>{cancelAnimationFrame(raf.current);window.removeEventListener('resize',resize)}
  },[])
  return(
    <canvas ref={ref} style={{position:'absolute',bottom:'-60px',left:0,width:'100%',height:'55%',
      pointerEvents:'none',zIndex:1,
      maskImage:'linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.3) 20%,rgba(0,0,0,.6) 48%,rgba(0,0,0,.3) 78%,transparent 100%)',
      WebkitMaskImage:'linear-gradient(to bottom,transparent 0%,rgba(0,0,0,.3) 20%,rgba(0,0,0,.6) 48%,rgba(0,0,0,.3) 78%,transparent 100%)'}}/>
  )
}

/* ─── FIX ICON URL (force white for icongr.am, passthrough others) */
const fixIcon = url => {
  if(!url) return 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/devicon/devicon-original.svg'
  if(url.includes('icongr.am')) return url.replace('color=currentColor','color=ffffff')
  return url
}
const FALLBACK_ICON = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/devicon/devicon-original.svg'

/* ─── SPHERE BADGE WITH RELIABLE FALLBACK ───────────────────── */
/* Selected sphere icon state — shared via ref ──────────────── */
const sphereSelected = {idx: -1}

function SphereBadge({item, idx, onSelect, isSelected}){
  const [src,setSrc]=useState(()=>fixIcon(item.icon))
  const glow = isSelected
    ? `drop-shadow(0 0 14px ${item.c}) drop-shadow(0 0 28px ${item.c}aa)`
    : `drop-shadow(0 0 5px ${item.c}99)`
  return(
    <div
      className="tbadge-icon"
      onClick={e=>{e.stopPropagation();onSelect(isSelected?-1:idx)}}
      style={{
        width:48, height:48,
        background: isSelected ? `${item.c}22` : 'rgba(4,3,14,.55)',
        border: isSelected ? `2px solid ${item.c}` : `1px solid ${item.c}55`,
        borderRadius:'50%',
        boxShadow: isSelected
          ? `0 0 24px ${item.c}, 0 0 48px ${item.c}55, inset 0 0 12px ${item.c}22`
          : `0 0 10px ${item.c}33`,
        padding:8,
        display:'flex',alignItems:'center',justifyContent:'center',
        cursor:'pointer',
        transition:'all .3s cubic-bezier(.22,1,.36,1)',
        backdropFilter:'blur(6px)',
        WebkitBackdropFilter:'blur(6px)',
        pointerEvents:'all',
      }}>
      <img
        src={src}
        alt={item.label}
        loading="lazy"
        style={{
          width:'100%', height:'100%',
          objectFit:'contain', display:'block',
          filter: glow,
          transition:'filter .3s ease',
        }}
        onError={()=>setSrc(FALLBACK_ICON)}
      />
    </div>
  )
}

/* ─── TECH SPHERE ───────────────────────────────────────────── */
const SPH_W=2.1,CAM_Z=5.5,FOV_S=610
function rotatePt(x0,y0,z0,rx,ry){
  const cx=Math.cos(rx),sx=Math.sin(rx)
  const y1=y0*cx-z0*sx,z1=y0*sx+z0*cx
  const cy=Math.cos(ry),sy=Math.sin(ry)
  return{x:x0*cy+z1*sy,y:y1,z:-x0*sy+z1*cy}
}
function TechSphere(){
  const cntRef=useRef(null),cvRef=useRef(null),tagsRef=useRef([]),rotRef=useRef({x:.25,y:0,tx:.25,ty:0}),rafRef=useRef(null)
  // SPH_BADGE_R=2.3: badges orbit in sphere atmosphere, on the surface edge
  const SPH_BADGE_R = 2.3
  const [selectedIdx,setSelectedIdx]=useState(-1)

  const updateTags=useCallback((rx,ry)=>{
    const cnt=cntRef.current; if(!cnt) return
    const W=cnt.offsetWidth||560, H=cnt.offsetHeight||560
    const CX=W/2, CY=H/2
    // Focal length: matches THREE.js PerspectiveCamera FOV=50°
    const fov=(W/2)/Math.tan(25*Math.PI/180)
    TECH.forEach((item,i)=>{
      const el=tagsRef.current[i];if(!el) return
      const pt=rotatePt(item.px,item.py,item.pz,rx,ry)
      // Use SPH_BADGE_R for screen X/Y (places icon outside sphere)
      const wx=pt.x*SPH_BADGE_R, wy=pt.y*SPH_BADGE_R
      // Use SPH_W for Z depth (correct front/back culling)
      const wz=pt.z*SPH_W
      const dist=CAM_Z-wz
      const sx=CX+wx*fov/dist, sy=CY-wy*fov/dist
      // Depth for opacity/scale based on actual sphere surface z
      const depth=(wz+SPH_W)/(2*SPH_W)
      el.style.left=`${sx}px`
      el.style.top=`${sy}px`
      el.style.opacity=depth>0.08?Math.min(1,.2+depth*.82):0
      el.style.transform=`translate(-50%,-50%) scale(${0.55+depth*.55})`
      el.style.zIndex=Math.round(depth*100)
    })
  },[])
  useEffect(()=>{
    const canvas=cvRef.current,container=cntRef.current;if(!canvas||!container) return
    const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true})
    renderer.setClearColor(0x000000,0);renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))
    const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(50,1,.1,100)
    camera.position.z=5.5
    const N=6500,geo=new THREE.BufferGeometry()
    const pos=new Float32Array(N*3),col=new Float32Array(N*3)
    for(let i=0;i<N;i++){
      const th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1),r=2.1+(Math.random()-.5)*.5
      pos[i*3]=r*Math.sin(ph)*Math.cos(th);pos[i*3+1]=r*Math.sin(ph)*Math.sin(th);pos[i*3+2]=r*Math.cos(ph)
      const t=Math.random();col[i*3]=.28+t*.22;col[i*3+1]=.12+t*.18;col[i*3+2]=.55+t*.36
    }
    geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('color',new THREE.BufferAttribute(col,3))
    const pts=new THREE.Points(geo,new THREE.PointsMaterial({size:.021,vertexColors:true,transparent:true,opacity:.88}))
    scene.add(pts)
    const mkW=(r,d,c,o)=>{const wf=new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(r,d)),new THREE.LineBasicMaterial({color:c,transparent:true,opacity:o}));scene.add(wf);return wf}
    const wf1=mkW(1.56,3,0x5b21b6,.16),wf2=mkW(2.24,1,0x0e7490,.07),wf3=mkW(.68,2,0xbe185d,.11)
    const onMM=e=>{
      const rect=container.getBoundingClientRect()
      const nx=(e.clientX-(rect.left+rect.width/2))/(rect.width/2)
      const ny=(e.clientY-(rect.top+rect.height/2))/(rect.height/2)
      rotRef.current.tx=Math.max(-1.6,Math.min(1.6,ny*1.6))
      rotRef.current.ty=Math.max(-2.8,Math.min(2.8,nx*2.8))
    }
    window.addEventListener('mousemove',onMM)
    const setSize=()=>{const w=canvas.offsetWidth,h=canvas.offsetHeight;if(w>0&&h>0){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}}
    setTimeout(setSize,80);window.addEventListener('resize',setSize)
    const loop=()=>{
      const r=rotRef.current;r.x+=(r.tx-r.x)*.10;r.y+=(r.ty-r.y)*.10+.003
      pts.rotation.x=r.x;pts.rotation.y=r.y
      wf1.rotation.x=r.x*.88;wf1.rotation.y=r.y*.88
      wf2.rotation.y=-r.y*.5;wf2.rotation.z=r.x*.3
      wf3.rotation.x=r.x*1.2;wf3.rotation.z=r.y*.4
      renderer.render(scene,camera);updateTags(r.x,r.y);rafRef.current=requestAnimationFrame(loop)
    }
    loop()
    return()=>{cancelAnimationFrame(rafRef.current);window.removeEventListener('mousemove',onMM);window.removeEventListener('resize',setSize);renderer.dispose()}
  },[updateTags])
  return(
    <div ref={cntRef} className="sphere-wrap"
      onClick={()=>setSelectedIdx(-1)}
      style={{position:'relative',width:560,height:560,margin:'0 auto',cursor:'crosshair',flexShrink:0,overflow:'visible'}}>
      <div style={{position:'absolute',inset:'-20%',borderRadius:'50%',pointerEvents:'none',zIndex:0,
        background:`radial-gradient(circle at center,rgba(124,58,237,.22) 0%,rgba(168,85,247,.12) 38%,rgba(236,72,153,.06) 60%,transparent 74%)`,
        filter:'blur(24px)',animation:'orbitPulse 7s ease-in-out infinite'}}/>
      <div className="sph-host" style={{position:'absolute',inset:0,zIndex:1}}>
        <canvas ref={cvRef} style={{width:'100%',height:'100%',display:'block'}}/>
      </div>
      <div style={{position:'absolute',inset:'8%',borderRadius:'50%',pointerEvents:'none',zIndex:2,border:'1px solid rgba(124,58,237,.1)'}}/>
      <div style={{position:'absolute',inset:0,zIndex:3}}>
        {TECH.map((item,i)=>(
          <div key={i} className="tbadge" ref={el=>tagsRef.current[i]=el}>
            <SphereBadge item={item} idx={i} onSelect={setSelectedIdx} isSelected={selectedIdx===i}/>
            <span className="tbadge-label" style={{
              color:selectedIdx===i?'#fff':item.c,
              fontWeight:selectedIdx===i?700:600,
              textShadow:selectedIdx===i?`0 0 12px ${item.c},0 0 24px ${item.c}`:'0 1px 10px rgba(0,0,0,1)',
              background:selectedIdx===i?`${item.c}30`:'rgba(0,0,0,.55)',
              border:selectedIdx===i?`1px solid ${item.c}60`:'none',
            }}>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ─── REVEAL HOOK ───────────────────────────────────────────── */
function useReveal(root){
  useEffect(()=>{
    if(!root) return
    const SEL='.reveal,.reveal-left,.reveal-right,.reveal-scale'
    const io=new IntersectionObserver(entries=>{
      entries.forEach(e=>{if(e.isIntersecting) e.target.classList.add('visible')})
    },{root,threshold:0.08,rootMargin:'0px 0px -30px 0px'})
    const observe=el=>{if(!el.classList.contains('visible')) io.observe(el)}
    root.querySelectorAll(SEL).forEach(observe)
    const mo=new MutationObserver(muts=>{
      muts.forEach(m=>{
        m.addedNodes.forEach(node=>{
          if(node.nodeType!==1) return
          if(node.matches&&node.matches(SEL)) observe(node)
          node.querySelectorAll&&node.querySelectorAll(SEL).forEach(observe)
        })
      })
    })
    mo.observe(root,{childList:true,subtree:true})
    return()=>{io.disconnect();mo.disconnect()}
  },[root])
}

/* ─── J.A.R.V.I.S SYSTEM ────────────────────────────────────── */
const _rnd = arr => arr[Math.floor(Math.random() * arr.length)]

const JARVIS_INTROS = [
  "Certainly.",
  "Right.",
  "Of course.",
  "Naturally.",
  "Let's see.",
  "Ah, interesting.",
  "As expected.",
  "Understood.",
  "Processing."
]

const JARVIS_BRAIN = {
  identity: {
    keywords: ["who are you", "who is sihle", "about", "introduce", "yourself"],
    responses: [
      "Sihle Dladla is an ICT Applications Development graduate with a strong focus on cybersecurity, cloud systems, and building practical, real-world solutions.",
      "You're looking at Sihle Dladla. Developer, structured thinker, and someone who prefers systems that actually work under pressure, scalable ansd secured from sneaky hackers.",
      "Sihle is an aspiring cybersecurity and cloud specialist, with a strong foundation in software development and system design."
    ]
  },

  projects: {
    keywords: ["projects", "work", "systems", "portfolio", "built"],
    responses: [
      "Sir has an impressive repo of projects he has worked on including an online  Student Card creation platform for his campus which was built as a group project in final year as a diploma in ICT student, a Data Breach Insights dashboard, Ai chatbot, MindCart which is a grocery price comparison app across the most popular south african grocery stores to help you buy smarter and keep some the change in your pockets ands many more . All built with real-world application in mind.",
      "He builds systems that solve practical problems: emergency response coordination, digitized student services, and cybersecurity analytics.",
      "Not just visual projects — most of his work focuses on functionality, scalability, and structured design."
    ],
    followup: [
      "Would you like a breakdown of a specific project?",
      "I can explain architecture, tech stack, or purpose — just specify."
    ]
  },

  project_details: {
    keywords: ["ump", "ceis", "student card", "databreach", "data breach", "honeypot"],
    responses: [
      "The Student Card System digitizes the full lifecycle — from registration to secure virtual issuance.",
      "The Data Breach Insights dashboard transforms raw breach data into actionable intelligence for security analysts and executive reporting."
    ]
  },

  skills: {
    keywords: ["skills", "tech stack", "technologies", "languages", "tools"],
    responses: [
      "A well-balanced stack: Java, Kotlin, Python, JavaScript, TypeScript, SQL — supported by AWS, Azure, Docker, and networking fundamentals.",
      "He operates across backend systems, mobile development, and cloud infrastructure, with growing specialization in cybersecurity.",
      "Beyond coding — networking, system support, and security principles are all part of his toolkit."
    ]
  },

  certifications: {
    keywords: ["cert", "certif", "aws", "cisco", "google", "azure"],
    responses: [
      "20+ certifications spanning cloud, networking, and cybersecurity — including AWS Cloud Practitioner, Google Cybersecurity, Cisco Ethical Hacker, and more.",
      "From Google Cybersecurity to Cisco Network Defense — his credentials cover the full security stack.",
      "AWS, Azure, Cisco, Google — a broad and deep certification portfolio built for real technical credibility."
    ]
  },

  career: {
    keywords: ["goal", "career", "future", "aspire", "ambition", "plan"],
    responses: [
      "The trajectory is clear — cybersecurity and cloud systems, with long-term goals of leading teams securing critical infrastructure.",
      "He's building toward becoming a cybersecurity specialist with strong cloud integration expertise.",
      "In simpler terms: build secure systems, protect data, and do it properly."
    ]
  },

  hire: {
    keywords: ["hire", "why hire", "should we", "recommend", "suitable"],
    responses: [
      "Because he combines technical skill with real-world discipline — accuracy, structure, and accountability.",
      "He doesn't just build systems — he understands reliability, security, and usability in practical environments.",
      "A strong foundation, proven responsibility, and clear growth trajectory in cybersecurity and cloud."
    ]
  },

  contact: {
    keywords: ["contact", "email", "reach", "connect", "linkedin", "github"],
    responses: [
      "Best reached at lindaletroy27@gmail.com — or via LinkedIn at in/sihledladla-dev.",
      "Drop him a message through the Contact section, or connect on GitHub at github.com/letroy969.",
      "Open to collaborations and opportunities — the Contact section below has everything you need."
    ]
  },

  fallback: {
    responses: [
      "That's slightly outside my scope. I specialize in Sihle — his work, skills, and experience.",
      "I could attempt an answer… but I prefer precision. Ask me something about his projects or skills.",
      "Interesting question. Not my domain, unfortunately. Try something related to his background or career."
    ]
  }
}

/* ─── SMART INTENT SCORING ─────────────────────────────────── */
const findIntent = input => {
  const t = input.toLowerCase().trim()

  let bestIntent = JARVIS_BRAIN.fallback
  let bestScore = 0

  for (const key in JARVIS_BRAIN) {
    const intent = JARVIS_BRAIN[key]

    if (!intent.keywords) continue

    let score = 0

    for (const kw of intent.keywords) {
      if (t.includes(kw.toLowerCase())) {
        // Give more weight to longer phrases
        score += kw.split(' ').length * 2
      }
    }

    if (score > bestScore) {
      bestScore = score
      bestIntent = intent
    }
  }

  return bestIntent
}

/* ─── SUGGESTED PROMPTS ───────────────────────────────────── */
const SUGGESTED = [
  "Who is Sihle Dladla?",
  "What tools does Sihle use?",
  "certifications ",
  "Why hire Sihle?"
]

/* ─── BOT REPLY ENGINE ────────────────────────────────────── */
const botReply = input => {
  const intent = findIntent(input)

  let resp = _rnd(intent.responses)

  if (intent.followup) {
    resp += " " + _rnd(intent.followup)
  }

  return `${_rnd(JARVIS_INTROS)} ${resp}`
}

/* JARVIS hexagon icon SVG */
function JarvisIcon({size=22}){
  return(
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="18,2 33,10 33,26 18,34 3,26 3,10" fill="none" stroke="rgba(124,58,237,.8)" strokeWidth="1.2"/>
      <polygon points="18,6 29,12 29,24 18,30 7,24 7,12" fill="none" stroke="rgba(6,182,212,.5)" strokeWidth=".8"/>
      <circle cx="18" cy="18" r="5.5" fill="none" stroke="rgba(124,58,237,.9)" strokeWidth="1.5"/>
      <circle cx="18" cy="18" r="2.5" fill="rgba(124,58,237,1)"/>
      <line x1="18" y1="6" x2="18" y2="12.5" stroke="rgba(124,58,237,.6)" strokeWidth=".8"/>
      <line x1="18" y1="23.5" x2="18" y2="30" stroke="rgba(124,58,237,.6)" strokeWidth=".8"/>
      <line x1="7" y1="12" x2="12.5" y2="15.2" stroke="rgba(6,182,212,.5)" strokeWidth=".8"/>
      <line x1="23.5" y1="20.8" x2="29" y2="24" stroke="rgba(6,182,212,.5)" strokeWidth=".8"/>
      <line x1="7" y1="24" x2="12.5" y2="20.8" stroke="rgba(6,182,212,.5)" strokeWidth=".8"/>
      <line x1="23.5" y1="15.2" x2="29" y2="12" stroke="rgba(6,182,212,.5)" strokeWidth=".8"/>
    </svg>
  )
}

function ChatBot(){
  const [open,setOpen]=useState(false)
  const [msgs,setMsgs]=useState([{from:'bot',text:" J.A.R.V.I.S online. I am Sihle's personal intelligence assistant. Welcome to Sir's digital world. Ask me anything about him, from his projects, skills, or experience.I am at your service"}])
  const [input,setInput]=useState(''),[typing,setTyping]=useState(false),[asked,setAsked]=useState([])
  const btm=useRef(null)
  const msgsRef = useRef(msgs)
  useEffect(()=>{btm.current?.scrollIntoView({behavior:'smooth'})},[msgs,typing])
  useEffect(() => {
    msgsRef.current = msgs
  }, [msgs])
  const send = useCallback(async (q) => {
  const text = (q || input).trim()
  if (!text || typing) return

  const userMsg = { from: 'user', text }

  setMsgs(prev => [...prev, userMsg])
  setInput('')
  setAsked(prev => [...prev, text])
  setTyping(true)

  try {
    const history = [...msgsRef.current, userMsg].slice(-8).map(m => ({
      role: m.from === 'bot' ? 'assistant' : 'user',
      content: m.text
    }))

    const res = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message: text,
        history
      })
    })

    if (!res.ok) {
  throw new Error(`API error ${res.status}`)
}

    const data = await res.json()

    setMsgs(prev => [
      ...prev,
      {
        from: 'bot',
        text: data.reply || 'Systems temporarily unavailable, Sir.'
      }
    ])
  } catch (err) {
    setMsgs(prev => [
      ...prev,
      {
        from: 'bot',
        text: 'Apologies, Sir. My systems encountered interference.'
      }
    ])
  } finally {
    setTyping(false)
  }
}, [input, typing])

  const avail=SUGGESTED.filter(s=>!asked.includes(s))
  const fmt=t=>t.split(/\*\*(.+?)\*\*/g).map((p,i)=>i%2===1?<strong key={i} style={{color:'#93c5fd',fontWeight:600}}>{p}</strong>:p)
  const JARVIS_BG='rgba(4,8,20,.97)'
  const JARVIS_BORDER='rgba(124,58,237,.28)'
  const JARVIS_ACCENT='rgba(6,182,212,.6)'
  return(
    <>
      {/* JARVIS toggle button */}
      <button onClick={()=>setOpen(o=>!o)}
        style={{position:'fixed',bottom:28,right:28,zIndex:500,
          width:56,height:56,borderRadius:'50%',border:'1.5px solid rgba(124,58,237,.6)',
          background:'linear-gradient(135deg,rgba(4,8,20,.97),rgba(55, 48, 67, 0.97))',
          cursor:'pointer',display:'flex',alignItems:'center',justifyContent:'center',
          boxShadow:`0 0 0 1px rgba(6,182,212,.2), 0 4px 24px rgba(124,58,237,.5), 0 0 40px rgba(124,58,237,.15)`,
          transition:'all .3s'}}>
        {open
          ?<X size={20} color="rgba(255,255,255,.8)"/>
          :<JarvisIcon size={26}/>
        }
      </button>

      {open&&(
        <div className="chat-wrap chat-panel" style={{
          position:'fixed',bottom:96,right:28,zIndex:499,
          width:356,maxHeight:540,
          background:JARVIS_BG,
          border:`1px solid ${JARVIS_BORDER}`,
          borderRadius:16,
          display:'flex',flexDirection:'column',
          overflow:'hidden',
          boxShadow:`0 0 0 1px rgba(6,182,212,.1), 0 20px 60px rgba(0,0,0,.7), 0 0 80px rgba(124,58,237,.08)`}}>

          {/* JARVIS Header */}
          <div style={{padding:'14px 18px',borderBottom:`1px solid ${JARVIS_BORDER}`,
            background:'rgba(4,8,20,.9)',
            display:'flex',alignItems:'center',gap:12,position:'relative',overflow:'hidden'}}>
            {/* Scan line */}
            <div style={{position:'absolute',top:0,left:0,right:0,height:1,background:`linear-gradient(90deg,transparent,${JARVIS_ACCENT},transparent)`,opacity:.8}}/>
            <div style={{width:36,height:36,borderRadius:'50%',flexShrink:0,
              background:'linear-gradient(135deg,rgba(12,4,28,1),rgba(4,8,20,1))',
              border:`1.5px solid rgba(124,58,237,.7)`,
              display:'flex',alignItems:'center',justifyContent:'center',
              boxShadow:`0 0 14px rgba(124,58,237,.5)`}}>
              <JarvisIcon size={20}/>
            </div>
            <div style={{flex:1}}>
              <p style={{fontSize:12,fontWeight:800,color:'#fff',fontFamily:"'Syne',sans-serif",letterSpacing:'.12em',textTransform:'uppercase'}}>J.A.R.V.I.S</p>
              <div style={{display:'flex',alignItems:'center',gap:5,marginTop:2}}>
                <div style={{width:5,height:5,borderRadius:'50%',background:'#22d3ee',boxShadow:'0 0 6px #22d3ee',animation:'blink 2s ease-in-out infinite'}}/>
                <p style={{fontSize:9,color:'rgba(6,182,212,.8)',letterSpacing:'.08em',fontFamily:'monospace'}}>SYSTEM ONLINE — SIHLE DLADLA</p>
              </div>
            </div>
            <button onClick={()=>setOpen(false)} style={{background:'none',border:'none',cursor:'pointer',color:'rgba(255,255,255,.3)',display:'flex'}}><X size={15}/></button>
          </div>

          {/* Messages */}
          <div style={{flex:1,overflowY:'auto',padding:'14px 14px 6px',display:'flex',flexDirection:'column',gap:10,
            background:`repeating-linear-gradient(0deg,transparent,transparent 24px,rgba(124,58,237,.015) 24px,rgba(124,58,237,.015) 25px)`}}>
            {msgs.map((m,i)=>(
              <div key={i} className="chat-msg" style={{display:'flex',justifyContent:m.from==='user'?'flex-end':'flex-start',gap:8,alignItems:'flex-end'}}>
                {m.from==='bot'&&(
                  <div style={{width:22,height:22,borderRadius:'50%',border:`1px solid rgba(124,58,237,.5)`,
                    background:'rgba(4,8,20,1)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,marginBottom:2}}>
                    <JarvisIcon size={13}/>
                  </div>
                )}
                <div style={{maxWidth:'80%',padding:'9px 13px',fontSize:13,lineHeight:1.65,fontFamily:'inherit',
                  borderRadius:m.from==='user'?'12px 12px 4px 12px':'12px 12px 12px 4px',
                  background:m.from==='user'
                    ?'linear-gradient(135deg,rgba(124,58,237,.8),rgba(147,51,234,.7))'
                    :'rgba(6,182,212,.06)',
                  border:m.from==='bot'?`1px solid rgba(6,182,212,.15)`:'none',
                  color:m.from==='user'?'#fff':'rgba(200,220,255,.85)',
                  boxShadow:m.from==='bot'?'inset 0 1px 0 rgba(6,182,212,.08)':'none',
                }}>
                  {fmt(m.text)}
                </div>
              </div>
            ))}
            {typing&&(
              <div style={{display:'flex',gap:8,alignItems:'flex-end'}}>
                <div style={{width:22,height:22,borderRadius:'50%',border:`1px solid rgba(124,58,237,.5)`,background:'rgba(4,8,20,1)',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>
                  <JarvisIcon size={13}/>
                </div>
                <div style={{padding:'10px 14px',borderRadius:'12px 12px 12px 4px',
                  background:'rgba(6,182,212,.06)',border:`1px solid rgba(6,182,212,.15)`,
                  display:'flex',gap:5,alignItems:'center'}}>
                  {['db1','db2','db3'].map(c=><div key={c} className={c} style={{width:4,height:4,borderRadius:'50%',background:'rgba(6,182,212,.7)'}}/>)}
                </div>
              </div>
            )}
            <div ref={btm}/>
          </div>

          {/* Suggested queries */}
          {avail.length>0&&(
            <div style={{padding:'8px 14px 4px',display:'flex',flexWrap:'wrap',gap:6,borderTop:`1px solid rgba(124,58,237,.12)`}}>
              {avail.slice(0,3).map(q=>(
                <button key={q} onClick={()=>send(q)}
                  style={{fontSize:10.5,padding:'4px 10px',borderRadius:100,cursor:'pointer',
                    background:'rgba(6,182,212,.06)',border:`1px solid rgba(6,182,212,.2)`,
                    color:'rgba(6,182,212,.85)',transition:'all .18s',fontFamily:'monospace',letterSpacing:'.02em'}}
                  onMouseEnter={e=>{e.target.style.background='rgba(6,182,212,.14)';e.target.style.borderColor='rgba(6,182,212,.4)'}}
                  onMouseLeave={e=>{e.target.style.background='rgba(6,182,212,.06)';e.target.style.borderColor='rgba(6,182,212,.2)'}}>
                  {q}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{padding:'10px 14px 12px',borderTop:`1px solid ${JARVIS_BORDER}`,
            display:'flex',alignItems:'center',gap:8,background:'rgba(4,8,20,.6)'}}>
            <span style={{fontSize:10,color:'rgba(6,182,212,.6)',fontFamily:'monospace',flexShrink:0,letterSpacing:'.05em'}}>{'>'}</span>
            <input className="ci" value={input} placeholder="Query J.A.R.V.I.S…"
              onChange={e=>setInput(e.target.value)}
              onKeyDown={e=>e.key==='Enter'&&send()}
              style={{fontFamily:'monospace',letterSpacing:'.02em'}}/>
            <button onClick={()=>send()}
              style={{width:30,height:30,flexShrink:0,borderRadius:6,border:`1px solid ${input.trim()?'rgba(124,58,237,.7)':'rgba(255,255,255,.08)'}`,
                background:input.trim()?'rgba(124,58,237,.3)':'transparent',
                cursor:input.trim()?'pointer':'default',
                display:'flex',alignItems:'center',justifyContent:'center',transition:'all .2s'}}>
              <Send size={13} color={input.trim()?'rgba(124,58,237,1)':'rgba(255,255,255,.2)'}/>
            </button>
          </div>
          {/* Bottom scan line */}
          <div style={{height:1,background:`linear-gradient(90deg,transparent,${JARVIS_ACCENT},transparent)`,opacity:.4}}/>
        </div>
      )}
    </>
  )
}

/* ─── LIQUID GLASS POINTER TRACKING ─────────────────────────── */
const REDUCED_MOTION = typeof window!=='undefined' && !!window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
// One rAF-batched write per element per frame; rect cached on enter so moves never force layout.
const glassState=new WeakMap()
function glassMove(e){
  const el=e.currentTarget
  let st=glassState.get(el)
  if(!st){st={rect:el.getBoundingClientRect(),x:0,y:0,mouse:false,raf:0};glassState.set(el,st)}
  st.x=e.clientX; st.y=e.clientY; st.mouse=e.pointerType==='mouse'
  if(st.raf) return
  st.raf=requestAnimationFrame(()=>{
    st.raf=0
    const r=st.rect, x=(st.x-r.left)/r.width, y=(st.y-r.top)/r.height
    el.style.setProperty('--mx',`${(x*100).toFixed(1)}%`)
    el.style.setProperty('--my',`${(y*100).toFixed(1)}%`)
    if(!REDUCED_MOTION && st.mouse){
      const tilt=Number(el.dataset.tilt||6)
      el.style.setProperty('--rx',`${((.5-y)*tilt).toFixed(2)}deg`)
      el.style.setProperty('--ry',`${((x-.5)*tilt).toFixed(2)}deg`)
      if(!el.classList.contains('moving')) el.classList.add('moving')
    }
  })
}
function glassLeave(e){
  const el=e.currentTarget, st=glassState.get(el)
  if(st&&st.raf) cancelAnimationFrame(st.raf)
  glassState.delete(el)
  el.style.setProperty('--rx','0deg'); el.style.setProperty('--ry','0deg')
  el.classList.remove('moving')
}
const thumbOf=src=>/^certificates\/[^/]+\.(png|jpe?g)$/i.test(src||'')?src.replace(/^certificates\/(.+)\.\w+$/,'certificates/thumbs/$1.webp'):src

/* ─── PROJECT CARD ──────────────────────────────────────────── */
function ProjectCard({p,delay}){
  const badgeColors={
    'Featured':'rgba(124,58,237,.9)','Web App':'rgba(6,182,212,.9)','Analytics':'rgba(236,72,153,.9)'
  }
  return(
    <div className={`reveal d${delay}`} style={{height:'100%'}}>
    <div className="pjc lgx" data-tilt="5" onPointerMove={glassMove} onPointerLeave={glassLeave}
      style={{overflow:'hidden',display:'flex',flexDirection:'column',height:'100%'}}>

      {/* Image */}
      <div style={{height:210,overflow:'hidden',position:'relative',flexShrink:0}}>
        <img className="proj-img" src={p.img} alt={p.title} loading="lazy" decoding="async" width={800} height={450} style={{width:'100%',height:'100%',objectFit:'cover'}}/>
        <div style={{position:'absolute',inset:0,background:`linear-gradient(to bottom,transparent 45%,rgba(4,3,14,.7) 100%)`}}/>
        <span className="proj-badge" style={{position:'absolute',top:14,left:14,background:badgeColors[p.badge]||'rgba(124,58,237,.9)',color:'#fff'}}>
          {p.badge}
        </span>
      </div>

      {/* Body */}
      <div style={{padding:'20px 20px 18px',flex:1,display:'flex',flexDirection:'column',gap:10}}>
        <div>
          <h3 style={{fontFamily:"'Syne',sans-serif",fontWeight:800,fontSize:20,color:'#fff',marginBottom:3}}>{p.title}</h3>
          <p style={{fontSize:12,color:p.color,fontWeight:600,letterSpacing:'.04em',textTransform:'uppercase'}}>{p.subtitle}</p>
        </div>
        <p style={{fontSize:13.5,color:'rgba(255,255,255,.5)',lineHeight:1.72,flex:1}}>{p.desc}</p>
        <div style={{display:'flex',flexWrap:'wrap',gap:6}}>
          {p.tags.map(t=>(
            <span key={t} style={{fontSize:11,padding:'3px 10px',background:`${p.color}18`,border:`1px solid ${p.color}33`,borderRadius:100,color:p.color}}>{t}</span>
          ))}
        </div>
        <div style={{display:'flex',gap:10,marginTop:4}}>
          {p.live
            ?<a className="glass-btn" href={p.live} target="_blank" rel="noreferrer"
                style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:5,padding:'9px',
                  background:'transparent',border:`1px solid ${BORDER}`,color:TEAL,borderRadius:9,fontSize:12.5,textDecoration:'none',transition:'all .2s'}}>
                <ExternalLink size={12}/>{p.liveLabel||'Live Demo'}
              </a>
            :<span style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:5,padding:'9px',
                background:'transparent',border:`1px solid ${BORDER}`,color:'rgba(255,255,255,.3)',borderRadius:9,fontSize:12.5,cursor:'not-allowed'}}>
                🔧 Coming Soon
              </span>
          }
          <a className="glass-btn" href={p.repo} target="_blank" rel="noreferrer"
            style={{flex:1,display:'flex',alignItems:'center',justifyContent:'center',gap:5,padding:'9px',
              background:'transparent',border:`1px solid ${BORDER}`,color:'rgba(255,255,255,.55)',borderRadius:9,fontSize:12.5,cursor:'pointer',textDecoration:'none',transition:'all .2s'}}>
            <Github size={12}/>Source
          </a>
        </div>
      </div>
    </div>
    </div>
  )
}

/* ─── CERT LIGHTBOX ─────────────────────────────────────────── */
function CertLightbox({cert,onClose}){
  useEffect(()=>{
    if(!cert) return
    const onKey=e=>{if(e.key==='Escape') onClose()}
    window.addEventListener('keydown',onKey)
    return()=>window.removeEventListener('keydown',onKey)
  },[cert,onClose])
  if(!cert) return null
  return(
    <div onClick={onClose} role="dialog" aria-modal="true" aria-label={cert.name} style={{position:'fixed',inset:0,zIndex:900,
      background:'rgba(4,3,14,.72)',backdropFilter:'blur(14px) saturate(140%)',WebkitBackdropFilter:'blur(14px) saturate(140%)',
      display:'flex',alignItems:'center',justifyContent:'center',padding:'20px',animation:'panelIn .4s cubic-bezier(.22,1,.36,1) both'}}>
      <div onClick={e=>e.stopPropagation()} style={{maxWidth:'min(92vw,900px)',width:'100%',
        background:'linear-gradient(140deg,rgba(255,255,255,.09),rgba(255,255,255,.03))',
        backdropFilter:'blur(24px) saturate(170%)',WebkitBackdropFilter:'blur(24px) saturate(170%)',
        borderRadius:22,overflow:'hidden',
        border:'1px solid rgba(255,255,255,.16)',boxShadow:'inset 1px 1px 0 rgba(255,255,255,.25),0 30px 80px rgba(0,0,0,.7)'}}>
        {/* Header */}
        <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',
          padding:'16px 20px',borderBottom:'1px solid rgba(255,255,255,.07)',
          background:'rgba(124,58,237,.08)'}}>
          <div>
            <p style={{fontSize:16,fontWeight:700,color:'#fff',fontFamily:"'Syne',sans-serif"}}>{cert.name}</p>
            <p style={{fontSize:12,color:'rgba(255,255,255,.5)',marginTop:2}}>{cert.provider} · {cert.year}</p>
          </div>
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            {cert.verify&&(
              <a href={cert.verify} target="_blank" rel="noreferrer"
                style={{fontSize:12,color:'#7c3aed',textDecoration:'none',border:'1px solid rgba(124,58,237,.4)',
                  borderRadius:100,padding:'5px 14px',transition:'all .2s'}}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(124,58,237,.15)'}
                onMouseLeave={e=>e.currentTarget.style.background='transparent'}>
                Verify ↗
              </a>
            )}
            <button onClick={onClose} style={{background:'rgba(255,255,255,.08)',border:'1px solid rgba(255,255,255,.1)',
              borderRadius:8,width:34,height:34,cursor:'pointer',color:'#fff',
              display:'flex',alignItems:'center',justifyContent:'center'}}>
              <X size={16}/>
            </button>
          </div>
        </div>
        {/* Certificate image */}
        <div style={{padding:'0',background:'#1a1826',maxHeight:'75vh',overflow:'auto'}}>
          <img src={cert.img} alt={cert.name}
            style={{width:'100%',display:'block',objectFit:'contain'}}/>
        </div>
      </div>
    </div>
  )
}

/* ─── CERT CARD — thumbnail + lightbox on click ─────────────── */
function CertCard({c,delay,onOpen}){
  const [iconErr,setIconErr]=useState(false)
  const initials=c.provider.split(' ').map(w=>w[0]).join('').slice(0,3).toUpperCase()
  return(
    <div className={`reveal d${delay}`} style={{height:'100%'}}>
    <div className="crc lgx" data-tilt="8" role="button" tabIndex={0} aria-label={`View ${c.name} certificate`}
      onClick={()=>onOpen(c)}
      onKeyDown={e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();onOpen(c)}}}
      onPointerMove={glassMove} onPointerLeave={glassLeave}
      style={{borderRadius:18,overflow:'hidden',display:'flex',flexDirection:'column',height:'100%'}}>

      {/* Certificate image thumbnail */}
      <div style={{height:160,overflow:'hidden',position:'relative',background:'#1a1826',flexShrink:0}}>
        {c.img
          ?<img src={thumbOf(c.img)} alt={c.name} loading="lazy" decoding="async" width={560} height={400}
              onError={e=>{if(e.currentTarget.src.indexOf('/thumbs/')>-1) e.currentTarget.src=c.img}}
              style={{width:'100%',height:'100%',objectFit:'cover',objectPosition:'top',
                transition:'transform .45s cubic-bezier(.22,1,.36,1)'}}/>
          :<div style={{width:'100%',height:'100%',display:'flex',alignItems:'center',justifyContent:'center',
              background:`linear-gradient(135deg,${c.dot}20,rgba(4,3,14,.9))`}}>
              <Award size={32} color={c.dot} style={{opacity:.4}}/>
            </div>
        }
        {/* Hover overlay */}
        <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,.0)',display:'flex',alignItems:'center',
          justifyContent:'center',transition:'all .25s',opacity:0}}
          className="cert-hover-overlay">
          <span style={{color:'#fff',fontSize:12,fontWeight:600,background:'rgba(255,255,255,.12)',
            border:'1px solid rgba(255,255,255,.35)',boxShadow:'inset 1px 1px 0 rgba(255,255,255,.4),0 6px 20px rgba(0,0,0,.35)',
            backdropFilter:'blur(12px)',WebkitBackdropFilter:'blur(12px)',
            padding:'7px 18px',borderRadius:100}}>View Certificate</span>
        </div>
        {/* Level badge */}
        <span style={{position:'absolute',top:10,left:10,fontSize:9,fontWeight:700,color:'#fff',boxShadow:`inset 0 0 0 1px ${c.dot}90`,
          background:'rgba(0,0,0,.75)',border:`1px solid ${c.dot}50`,
          borderRadius:100,padding:'3px 10px',letterSpacing:'.06em',
          textTransform:'uppercase',fontFamily:"'Syne',sans-serif",backdropFilter:'blur(4px)'}}>{c.level}</span>
        {/* Year */}
        <span style={{position:'absolute',top:10,right:10,fontSize:9,color:'rgba(255,255,255,.5)',
          background:'rgba(0,0,0,.6)',borderRadius:100,padding:'3px 8px',backdropFilter:'blur(4px)'}}>{c.year}</span>
      </div>

      {/* Info footer */}
      <div style={{padding:'12px 14px',display:'flex',alignItems:'center',gap:10,borderTop:`1px solid ${c.dot}22`,
        background:`linear-gradient(135deg,${c.dot}08,rgba(4,3,14,.4))`}}>
        {c.icon&&!iconErr
          ?<img src={c.icon} alt="" loading="lazy" style={{width:18,height:18,objectFit:'contain',flexShrink:0}}
              onError={()=>setIconErr(true)}/>
          :<div style={{width:18,height:18,borderRadius:3,background:`${c.dot}30`,display:'flex',alignItems:'center',
              justifyContent:'center',fontSize:7,fontWeight:800,color:c.dot,flexShrink:0}}>{initials[0]}</div>
        }
        <div style={{flex:1,minWidth:0}}>
          <p style={{fontSize:12,color:'#fff',fontWeight:600,lineHeight:1.3,
            overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{c.name}</p>
          <p style={{fontSize:10,color:'rgba(255,255,255,.38)',marginTop:1}}>{c.provider}</p>
        </div>
        {c.verify&&<span style={{fontSize:9,color:c.dot,flexShrink:0}}>✓</span>}
      </div>
      <div style={{height:2,background:`linear-gradient(90deg,${c.dot},transparent)`,opacity:.55}}/>
    </div>
    </div>
  )
}

/* ─── TECH ICON CARD ────────────────────────────────────────── */
function TechIconCard({t,delay,idx}){
  const [src,setSrc]=useState(()=>fixIcon(t.icon))
  return(
    <div className="tic-wrap" style={{animationDelay:`${Math.min(idx||0,24)*0.035}s`}}>
    <div className="tic lgx" data-tilt="14" onPointerMove={glassMove} onPointerLeave={glassLeave}
      style={{
        background:`linear-gradient(150deg,${t.bg&&t.bg.length===7?t.bg+'cc':'rgba(255,255,255,.03)'} 0%,rgba(255,255,255,.035) 100%)`,
        borderRadius:20,
        display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',
        gap:14,padding:'28px 12px 22px',
        cursor:'default',aspectRatio:'1',
        position:'relative',overflow:'hidden',
        minHeight:140,
      }}>
      {/* Radial glow background */}
      <div style={{position:'absolute',inset:0,
        background:`radial-gradient(circle at 50% 35%,${t.glow||'rgba(255,255,255,.04)'} 0%,transparent 68%)`,
        pointerEvents:'none',zIndex:0}}/>
      {/* Icon */}
      <img
        src={src}
        alt={t.name}
        loading="lazy"
        style={{width:58,height:58,objectFit:'contain',position:'relative',zIndex:1,display:'block'}}
        onError={()=>setSrc(FALLBACK_ICON)}
      />
      <span style={{fontSize:12,fontWeight:700,color:'rgba(255,255,255,.82)',fontFamily:"'Syne',sans-serif",
        textAlign:'center',lineHeight:1.25,position:'relative',zIndex:1,letterSpacing:'-.01em'}}>{t.name}</span>
    </div>
    </div>
  )
}

/* ─── TYPING SLOGAN ─────────────────────────────────────────── */
const SLOGANS = [
  'Building secure, scalable systems for the modern web',
  'Designing cloud infrastructure that performs and protects',
  'Engineering resilient systems built for real-world demands',
]
function TypingSlogan(){
  const [idx,setIdx]=useState(0)
  const [displayed,setDisplayed]=useState('')
  const [phase,setPhase]=useState('typing') // typing | pause | erasing
  const rafRef=useRef(null)

  useEffect(()=>{
    let charIdx=0
    let running=true
    const target=SLOGANS[idx]

    const typeChar=()=>{
      if(!running) return
      if(phase==='typing'){
        if(charIdx<=target.length){
          setDisplayed(target.slice(0,charIdx))
          charIdx++
          rafRef.current=setTimeout(typeChar, charIdx===1?120:42+Math.random()*24)
        } else {
          rafRef.current=setTimeout(()=>{if(running) setPhase('erasing')}, 2200)
        }
      }
    }

    if(phase==='typing'){
      charIdx=displayed.length
      typeChar()
    } else if(phase==='erasing'){
      let rem=displayed.length
      const erase=()=>{
        if(!running) return
        if(rem>=0){
          setDisplayed(prev=>prev.slice(0,rem))
          rem--
          rafRef.current=setTimeout(erase,22)
        } else {
          setIdx(i=>(i+1)%SLOGANS.length)
          setPhase('typing')
        }
      }
      erase()
    }

    return()=>{running=false;clearTimeout(rafRef.current)}
  },[idx,phase])

  return(
    <p style={{fontSize:16,color:'rgba(255,255,255,.55)',fontWeight:300,maxWidth:460,lineHeight:1.78,minHeight:80,position:'relative'}}>
      {displayed}
      <span style={{display:'inline-block',width:2,height:'1em',background:PURPLE,marginLeft:2,
        verticalAlign:'text-bottom',animation:'blink 1s step-end infinite'}}/>
    </p>
  )
}

/* ─── JARVIS ORB — teal particle torus matching JARVIS animation ── */
function JarvisOrb(){
  const cntRef=useRef(null), cvRef=useRef(null), rafRef=useRef(null)
  const mRef=useRef({x:0,y:0,hovering:false,amp:0.07})

  useEffect(()=>{
    const cv=cvRef.current, cnt=cntRef.current
    if(!cv||!cnt) return

    const renderer=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true})
    renderer.setClearColor(0x000000,0)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2))

    const scene=new THREE.Scene()
    const camera=new THREE.PerspectiveCamera(48,1,0.1,100)
    camera.position.z=4.8

    // ── Main torus particle ring ──────────────────────────────
    const N=14000
    const R=1.72   // major radius
    const geo=new THREE.BufferGeometry()
    const pos=new Float32Array(N*3)
    const col=new Float32Array(N*3)
    const uArr=new Float32Array(N)   // u angle around ring
    const vArr=new Float32Array(N)   // v angle around tube
    const rArr=new Float32Array(N)   // tube radius per point

    for(let i=0;i<N;i++){
      const u=Math.random()*Math.PI*2
      const v=Math.random()*Math.PI*2
      const r=0.10+Math.random()*0.32  // vary tube radius for organic look

      pos[i*3]  =(R+r*Math.cos(v))*Math.cos(u)
      pos[i*3+1]=(R+r*Math.cos(v))*Math.sin(u)
      pos[i*3+2]=r*Math.sin(v)

      uArr[i]=u; vArr[i]=v; rArr[i]=r

      // Teal-cyan gradient with subtle variation
      const bright=0.55+Math.random()*0.45
      col[i*3]  =0+Math.random()*0.04          // R nearly 0
      col[i*3+1]=0.65*bright+Math.random()*0.20 // G  teal
      col[i*3+2]=0.68*bright+Math.random()*0.20 // B  cyan
    }

    geo.setAttribute('position',new THREE.BufferAttribute(pos,3))
    geo.setAttribute('color',   new THREE.BufferAttribute(col,3))

    const mat=new THREE.PointsMaterial({
      size:0.014,
      vertexColors:true,
      transparent:true,
      opacity:0.88,
      blending:THREE.AdditiveBlending,
      depthWrite:false,
    })
    const ring=new THREE.Points(geo,mat)
    scene.add(ring)

    // ── Inner secondary ring (thinner, slightly different radius) ──
    const N2=4000, R2=1.72
    const geo2=new THREE.BufferGeometry()
    const pos2=new Float32Array(N2*3), col2=new Float32Array(N2*3)
    const u2=new Float32Array(N2), v2=new Float32Array(N2), r2=new Float32Array(N2)
    for(let i=0;i<N2;i++){
      const u=Math.random()*Math.PI*2, v=Math.random()*Math.PI*2
      const r=0.05+Math.random()*0.10
      pos2[i*3]  =(R2+r*Math.cos(v))*Math.cos(u)
      pos2[i*3+1]=(R2+r*Math.cos(v))*Math.sin(u)
      pos2[i*3+2]=r*Math.sin(v)
      u2[i]=u; v2[i]=v; r2[i]=r
      col2[i*3]=0.02; col2[i*3+1]=0.9+Math.random()*0.1; col2[i*3+2]=0.85+Math.random()*0.15
    }
    geo2.setAttribute('position',new THREE.BufferAttribute(pos2,3))
    geo2.setAttribute('color',   new THREE.BufferAttribute(col2,3))
    const ring2=new THREE.Points(geo2,new THREE.PointsMaterial({
      size:0.009,vertexColors:true,transparent:true,opacity:0.7,
      blending:THREE.AdditiveBlending,depthWrite:false,
    }))
    scene.add(ring2)

    // ── Center glow core ──────────────────────────────────────
    const coreG=new THREE.SphereGeometry(0.09,20,20)
    const coreM=new THREE.MeshBasicMaterial({color:0x00e8cc,transparent:true,opacity:0.7,blending:THREE.AdditiveBlending})
    const core=new THREE.Mesh(coreG,coreM)
    scene.add(core)

    // Point light for scene ambiance
    const light=new THREE.PointLight(0x00d4b8,1.2,8)
    light.position.set(0,0,2); scene.add(light)

    // ── Mouse listeners ───────────────────────────────────────
    const onMM=e=>{
      const r=cnt.getBoundingClientRect()
      mRef.current.x=((e.clientX-r.left)/r.width)*2-1
      mRef.current.y=-((e.clientY-r.top)/r.height)*2+1
    }
    const onEnter=()=>{ mRef.current.hovering=true }
    const onLeave=()=>{ mRef.current.hovering=false }
    cnt.addEventListener('mousemove',onMM)
    cnt.addEventListener('mouseenter',onEnter)
    cnt.addEventListener('mouseleave',onLeave)

    const setSize=()=>{
      const w=cv.offsetWidth,h=cv.offsetHeight
      if(w>0&&h>0){renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
    }
    setTimeout(setSize,80); window.addEventListener('resize',setSize)

    let t=0
    const loop=()=>{
      t+=0.004  // very slow wave speed matches GIF

      // Smooth lerp of hover amplitude
      const targetAmp=mRef.current.hovering?0.30:0.07
      mRef.current.amp+=(targetAmp-mRef.current.amp)*0.045

      const amp=mRef.current.amp
      const mx=(mRef.current.x||0)*0.28
      const my=(mRef.current.y||0)*0.22

      // ── Animate main ring ─────────────────────────────────
      const p=geo.attributes.position.array
      for(let i=0;i<N;i++){
        const u=uArr[i], v=vArr[i], r=rArr[i]
        // multi-frequency wave deforms the major radius
        const wave=
          Math.sin(u*3+t*1.4)*amp+
          Math.sin(u*5-t*0.9)*amp*0.55+
          Math.sin(u*7+t*0.5)*amp*0.28+
          Math.sin(u*2-t*0.3)*amp*0.18
        const rr=R+wave
        p[i*3]  =(rr+r*Math.cos(v))*Math.cos(u)
        p[i*3+1]=(rr+r*Math.cos(v))*Math.sin(u)
        p[i*3+2]=r*Math.sin(v)+Math.sin(u*4+t*0.7)*amp*0.22
      }
      geo.attributes.position.needsUpdate=true

      // ── Animate inner ring (offset phase) ─────────────────
      const p2=geo2.attributes.position.array
      for(let i=0;i<N2;i++){
        const u=u2[i], v=v2[i], r=r2[i]
        const wave=
          Math.sin(u*3+t*1.4+Math.PI)*amp*0.7+
          Math.sin(u*5-t*0.9+1)*amp*0.35
        const rr=R2+wave
        p2[i*3]  =(rr+r*Math.cos(v))*Math.cos(u)
        p2[i*3+1]=(rr+r*Math.cos(v))*Math.sin(u)
        p2[i*3+2]=r*Math.sin(v)
      }
      geo2.attributes.position.needsUpdate=true

      // Core pulse
      const pulse=Math.sin(t*1.5)*0.5+0.5
      core.scale.setScalar(1+pulse*0.4)
      coreM.opacity=0.4+pulse*0.4

      // Rotation: very slow, slight mouse tilt
      ring.rotation.z +=0.0012
      ring.rotation.x = Math.sin(t*0.18)*0.06 + my*0.25
      ring.rotation.y = Math.cos(t*0.12)*0.04 + mx*0.30
      ring2.rotation.z=ring.rotation.z+Math.PI/7
      ring2.rotation.x=ring.rotation.x*0.8
      ring2.rotation.y=ring.rotation.y*0.8

      renderer.render(scene,camera)
      rafRef.current=requestAnimationFrame(loop)
    }
    loop()

    return()=>{
      cancelAnimationFrame(rafRef.current)
      cnt.removeEventListener('mousemove',onMM)
      cnt.removeEventListener('mouseenter',onEnter)
      cnt.removeEventListener('mouseleave',onLeave)
      window.removeEventListener('resize',setSize)
      geo.dispose(); geo2.dispose(); mat.dispose(); coreG.dispose(); coreM.dispose()
      renderer.dispose()
    }
  },[])

  return(
    <div ref={cntRef} className="hud-wrap"
      style={{position:'relative',flex:'0 0 auto',
        width:'min(460px,42vw)',height:'min(460px,42vw)',
        alignSelf:'center',cursor:'crosshair',flexShrink:0}}>
      {/* Outer ambient glow — bleeds into page */}
      <div style={{position:'absolute',inset:'-18%',borderRadius:'50%',
        background:'radial-gradient(circle at center,rgba(0,212,184,.14) 0%,rgba(0,180,160,.06) 45%,transparent 72%)',
        filter:'blur(28px)',animation:'orbitPulse 5s ease-in-out infinite',pointerEvents:'none'}}/>
      <canvas ref={cvRef} style={{width:'100%',height:'100%',display:'block'}}/>
    </div>
  )
}

function TimelineSection(){
  const { meta, entries } = TIMELINE

  return (
    <section id="timeline" style={{position:'relative',padding:'40px 5vw 110px',zIndex:1}}>
      <div style={{maxWidth:1040,width:'100%',margin:'0 auto 28px'}}>
        <h2 className="reveal d1" style={{fontFamily:"'Syne',sans-serif",fontWeight:800,letterSpacing:'-0.02em',color:'#fff',fontSize:'clamp(30px,4vw,52px)',marginBottom:14}}>
          Education <span style={{color:PURPLE}}>& Experience</span>
        </h2>
      </div>
      <div className="timeline-shell">
        <header className="reveal d1" style={{marginBottom:56}}>
          <div style={{display:'flex',flexWrap:'wrap',alignItems:'center',justifyContent:'space-between',gap:20,marginBottom:18}}>
            <div>
              <h3 style={{margin:'0 0 8px',fontSize:'clamp(34px,4vw,48px)',lineHeight:1,color:'#fff',letterSpacing:'-.04em',fontFamily:"'Syne',sans-serif"}}>
                {meta.name}
              </h3>
              <p style={{margin:0,color:'rgba(255,255,255,.62)',fontSize:17}}>
                {meta.title}
              </p>
            </div>
            <div style={{display:'inline-flex',alignItems:'center',gap:10,color:'rgba(255,255,255,.58)',fontSize:14}}>
              <span style={{position:'relative',display:'inline-flex',width:8,height:8,borderRadius:'50%',background:'#22c55e'}}>
                <span style={{position:'absolute',inset:0,borderRadius:'50%',background:'#22c55e',opacity:.5,animation:'pulse 2s ease-in-out infinite'}} />
              </span>
              {meta.statusMessage}
            </div>
          </div>
          <div style={{height:1,background:'rgba(255,255,255,.08)'}} />
        </header>

        <ol style={{listStyle:'none',margin:0,padding:0}}>
          {entries.map((entry,index)=>{
            const Icon = TIMELINE_ICONS[entry.icon]
            return (
              <li
                key={entry.id}
                className="timeline-item reveal"
                style={{transitionDelay:`${Math.min(index * 0.08, 0.4)}s`}}
              >
                <div className={`timeline-date ${entry.highlight ? 'highlight' : ''}`}>{entry.date}</div>
                <div className="timeline-axis-col">
                  {index !== 0 && <div className="timeline-axis-top" />}
                  <div className={`timeline-node ${entry.highlight ? 'highlight' : ''}`} />
                  {index !== entries.length - 1 && <div className="timeline-axis-bottom" />}
                </div>
                <div className="timeline-card">
                  <div className="timeline-title-row">
                    {Icon ? <Icon className="timeline-icon" /> : null}
                    <h4 className="timeline-title">{entry.title}</h4>
                  </div>
                  <p className="timeline-desc">{entry.description}</p>
                  {entry.modules ? (
                    <>
                      <p className="timeline-modules-label">Modules</p>
                      <ul className="timeline-modules">
                        {entry.modules.map(module => <li key={module}>{module}</li>)}
                      </ul>
                    </>
                  ) : null}
                  <span className="timeline-badge">[{entry.category}]</span>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}

/* ─── APP ───────────────────────────────────────────────────── */
/* ─── CONTACT (own component: typing never re-renders the page) ─ */
const EMAIL_RE=/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MSG_MAX=1000
const CONTACT_LINKS=[
  {Icon:Mail,     label:'Email',     val:ME.email,               href:`mailto:${ME.email}`, color:'#a78bfa', copy:true},
  {Icon:Linkedin, label:'LinkedIn',  val:'in/sihledladla-dev',   href:ME.linkedin,          color:'#3b9bff'},
  {Icon:Github,   label:'GitHub',    val:'letroy969',            href:ME.github,            color:'#e2e8f0'},
  {Icon:Globe,    label:'Portfolio', val:'letroy969.github.io',  href:ME.website,           color:TEAL},
]
const CONTACT_TOPICS=['Internship','Job opportunity','Collaboration','Just saying hi']
const CONTACT_H={fontFamily:"'Syne',sans-serif",fontWeight:800,letterSpacing:'-0.02em',color:'#fff'}

function ContactSection(){
  const [form,setForm]=useState({name:'',email:'',topic:CONTACT_TOPICS[0],message:''})
  const [touched,setTouched]=useState({})
  const [status,setStatus]=useState('idle') // idle | sent
  const [copied,setCopied]=useState(false)
  const copyTimer=useRef(0)
  useEffect(()=>()=>clearTimeout(copyTimer.current),[])

  const errors={
    name:form.name.trim().length<2?'Please enter your name':'',
    email:!EMAIL_RE.test(form.email.trim())?'Enter a valid email address':'',
    message:form.message.trim().length<10?'Message needs at least 10 characters':'',
  }
  const valid=!errors.name&&!errors.email&&!errors.message
  const set=k=>e=>{const v=e.target.value;setForm(f=>({...f,[k]:k==='message'?v.slice(0,MSG_MAX):v}))}
  const blur=k=>()=>setTouched(t=>t[k]?t:{...t,[k]:true})

  const copyEmail=async e=>{
    e.preventDefault(); e.stopPropagation()
    try{await navigator.clipboard.writeText(ME.email)}catch{
      const ta=document.createElement('textarea');ta.value=ME.email;document.body.appendChild(ta);ta.select()
      try{document.execCommand('copy')}catch{/* ignore */}
      ta.remove()
    }
    setCopied(true); clearTimeout(copyTimer.current); copyTimer.current=setTimeout(()=>setCopied(false),1800)
  }

  const submit=e=>{
    if(e) e.preventDefault()
    if(!valid){setTouched({name:true,email:true,message:true});return}
    const subject=`${form.topic} — from ${form.name.trim()}`
    const body=`${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`
    window.location.href=`mailto:${ME.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setStatus('sent')
  }

  const field=(k,Icon,ph,type='text')=>{
    const bad=touched[k]&&errors[k]
    const ok=!errors[k]&&form[k]
    return(
      <div>
        <label className={`lg-field ${bad?'bad':''} ${ok?'ok':''}`}>
          <Icon size={15}/>
          <input type={type} value={form[k]} onChange={set(k)} onBlur={blur(k)} placeholder={ph}
            aria-label={ph} aria-invalid={!!bad} autoComplete={k==='email'?'email':'name'}/>
          {ok&&<span className="lg-okdot" aria-hidden="true">✓</span>}
        </label>
        {bad&&<p className="lg-err">{errors[k]}</p>}
      </div>
    )
  }

  return(
    <section id="contact" style={{position:'relative',minHeight:'100vh',padding:'110px 5vw 80px',
      display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',zIndex:1}}>
      <div style={{maxWidth:900,width:'100%'}}>

        <div style={{textAlign:'center',marginBottom:30}}>
          <h2 className="reveal d1" style={{...CONTACT_H,fontSize:'clamp(30px,4vw,50px)',marginBottom:12}}>
            Get in <span style={{color:PURPLE}}>Touch</span>
          </h2>
          <p className="reveal d2" style={{fontSize:15,color:'rgba(255,255,255,.48)'}}>
            Open to internships, collaborations, and interesting conversations.
          </p>
        </div>

        <div className="reveal d2 lg-status">
          <span><i className="lg-live"/>{ME.status}</span>
          <span><MapPin size={13}/>{ME.location}</span>
          <span><Clock size={13}/>Usually replies within 24h</span>
        </div>

        <div className="contact-grid">
          <div className="reveal d3 contact-links">
            {CONTACT_LINKS.map(({Icon,label,val,href,color,copy})=>(
              <a key={label} href={href} target={href.startsWith('mailto:')?undefined:'_blank'} rel="noreferrer"
                className="lgx lg-link" data-tilt="4" onPointerMove={glassMove} onPointerLeave={glassLeave}
                style={{'--c':color}}>
                <span className="lg-link-ic"><Icon size={17}/></span>
                <span style={{flex:1,minWidth:0}}>
                  <span className="lg-link-l">{label}</span>
                  <span className="lg-link-v">{val}</span>
                </span>
                {copy
                  ?<button type="button" className={`lg-copy ${copied?'done':''}`} onClick={copyEmail} aria-label="Copy email address">
                     {copied?'Copied ✓':'Copy'}
                   </button>
                  :<ArrowRight size={15} className="lg-link-arrow"/>}
              </a>
            ))}
          </div>

          <div className="reveal d4">
          <form className="lgx lg-form" data-tilt="0" onSubmit={submit} noValidate
            onPointerMove={glassMove} onPointerLeave={glassLeave}
            onKeyDown={e=>{if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)) submit(e)}}>
            <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:16}}>
              <h3 style={{...CONTACT_H,fontSize:22}}>Send a <span style={{color:'#a78bfa'}}>Message</span></h3>
              <Send size={16} color="#a78bfa" style={{opacity:.6}}/>
            </div>

            {status==='sent'?(
              <div className="tab-panel" style={{textAlign:'center',padding:'22px 0 6px'}}>
                <div className="lg-done">✓</div>
                <p style={{color:'#fff',fontSize:17,fontWeight:600,marginBottom:6}}>Your email app should now be open</p>
                <p style={{color:'rgba(255,255,255,.5)',fontSize:13.5,lineHeight:1.6,marginBottom:20}}>
                  Your message is pre-filled. Just hit send there.<br/>Nothing opened? Copy my address instead.
                </p>
                <div style={{display:'flex',gap:10,justifyContent:'center',flexWrap:'wrap'}}>
                  <button type="button" className="lg-chip on" onClick={copyEmail}>{copied?'Copied ✓':'Copy email'}</button>
                  <button type="button" className="lg-chip" onClick={()=>setStatus('idle')}>Edit message</button>
                </div>
              </div>
            ):(
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                <div className="lg-topics" role="radiogroup" aria-label="What is this about?">
                  {CONTACT_TOPICS.map(t=>(
                    <button type="button" key={t} role="radio" aria-checked={form.topic===t}
                      className={`lg-chip ${form.topic===t?'on':''}`} onClick={()=>setForm(f=>({...f,topic:t}))}>{t}</button>
                  ))}
                </div>
                <div className="contact-row">
                  {field('name',User,'Your name')}
                  {field('email',AtSign,'Your email','email')}
                </div>
                <div>
                  <label className={`lg-field lg-area ${touched.message&&errors.message?'bad':''}`}>
                    <MessageSquare size={15} style={{marginTop:3,flexShrink:0}}/>
                    <textarea rows={5} value={form.message} onChange={set('message')} onBlur={blur('message')}
                      placeholder="Tell me about the role, project or idea…" aria-label="Message"/>
                  </label>
                  <div style={{display:'flex',justifyContent:'space-between',gap:10,marginTop:6}}>
                    <p className="lg-err" style={{margin:0}}>{touched.message?errors.message:''}</p>
                    <span style={{fontSize:11,flexShrink:0,color:form.message.length>MSG_MAX*.9?'#f9a8d4':'rgba(255,255,255,.3)'}}>{form.message.length}/{MSG_MAX}</span>
                  </div>
                </div>
                <button type="submit" className={`lg-send ${valid?'ready':''}`}>
                  Send Message <ChevronRight size={16}/>
                </button>
                <p style={{textAlign:'center',fontSize:11.5,color:'rgba(255,255,255,.32)'}}>
                  Opens your email app with everything pre-filled · Ctrl + Enter to send
                </p>
              </div>
            )}
          </form>
          </div>
        </div>
      </div>
    </section>
  )
}

/* memoised so Portfolio re-renders (scroll spy, tab/filter changes) skip unchanged subtrees */
const MProjectCard=memo(ProjectCard), MCertCard=memo(CertCard), MTechIconCard=memo(TechIconCard)
const MTechSphere=memo(TechSphere), MTimelineSection=memo(TimelineSection), MChatBot=memo(ChatBot)
const MJarvisOrb=memo(JarvisOrb), MDottedWave=memo(DottedWave), MGradientBG=memo(GradientBG)

export default function Portfolio(){
  const [active,setActive]=useState('home')
  const [tab,setTab]=useState('projects')
  const [certFilter,setCertFilter]=useState('All')
  const [techQuery,setTechQuery]=useState('')
  const tabRefs=useRef([])
  const SHOWCASE_TABS=[
    ['projects','Projects',Code2,PROJECTS.length],
    ['certs','Certificates',Award,CERTS.length],
    ['tech','Tech Stack',Layers,STACK_GRID.length],
  ]
  const tabIdx=Math.max(0,SHOWCASE_TABS.findIndex(t=>t[0]===tab))
  const onTabKey=e=>{
    const dir=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0
    if(!dir) return
    e.preventDefault()
    const next=(tabIdx+dir+SHOWCASE_TABS.length)%SHOWCASE_TABS.length
    setTab(SHOWCASE_TABS[next][0])
    tabRefs.current[next]&&tabRefs.current[next].focus()
  }
  const certLevels=['All',...Array.from(new Set(CERTS.map(c=>c.level).filter(Boolean)))]
  const visibleCerts=certFilter==='All'?CERTS:CERTS.filter(c=>c.level===certFilter)
  const tq=techQuery.trim().toLowerCase()
  const visibleTech=tq?STACK_GRID.filter(t=>t.name.toLowerCase().includes(tq)):STACK_GRID
  const [scrolled,setScrolled]=useState(false)
  const [mobileOpen,setMobileOpen]=useState(false)
  const [lightboxCert,setLightboxCert]=useState(null)
  const rootRef=useRef(null)
  const [rootEl,setRootEl]=useState(null)

  useReveal(rootEl)

  useEffect(()=>{
    const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)
    return()=>{try{document.head.removeChild(s)}catch(e){}}
  },[])

  useEffect(()=>{if(rootRef.current) setRootEl(rootRef.current)},[])

  useEffect(()=>{
    const el=rootRef.current;if(!el) return
    let raf=0
    const onScroll=()=>{if(!raf) raf=requestAnimationFrame(update)}
    const update=()=>{
      raf=0
      const st=el.scrollTop
      setScrolled(st>60)
      setMobileOpen(false)
      const ids=['home','about','techstack','portfolio','contact']
      for(let i=ids.length-1;i>=0;i--){
        const sec=document.getElementById(ids[i])
        if(sec&&sec.offsetTop<=st+140){setActive(ids[i]);break}
      }
    }
    el.addEventListener('scroll',onScroll,{passive:true})
    return()=>{el.removeEventListener('scroll',onScroll);if(raf) cancelAnimationFrame(raf)}
  },[])

  const scrollTo=id=>{
    const sec=document.getElementById(id)
    if(sec&&rootRef.current) rootRef.current.scrollTo({top:sec.offsetTop,behavior:'smooth'})
    setMobileOpen(false)
  }

  const H={fontFamily:"'Syne',sans-serif",fontWeight:800,letterSpacing:'-0.02em',color:'#fff'}
  const navLinks=[['home','Home'],['about','About'],['techstack','Tech Stack'],['portfolio','Portfolio'],['contact','Contact']]

  return(
    <div ref={rootRef} style={{height:'100vh',overflowY:'auto',overflowX:'hidden',background:BG,
      fontFamily:"'DM Sans',sans-serif",color:'#e2e8f0',position:'relative',scrollBehavior:'smooth'}}>

      <GlassFilter/>
      <MGradientBG/>

      {/* ── NAVBAR ─────────────────────────────────────────── */}
      <nav style={{position:'sticky',top:0,zIndex:400,display:'flex',alignItems:'center',
        justifyContent:'space-between',padding:'0 5vw',height:64,
        backdropFilter:'blur(24px)',WebkitBackdropFilter:'blur(24px)',
        background:'rgba(4,3,14,.8)',borderBottom:`1px solid ${BORDER}`}}>
        <span style={{...H,fontSize:19,color:PURPLE,cursor:'pointer'}} onClick={()=>scrollTo('home')}>Sihle Dladla</span>
        {!scrolled&&(
          <div style={{display:'flex',gap:28}}>
            {navLinks.map(([id,label])=>(
              <button key={id} className="nl" onClick={()=>scrollTo(id)}
                style={{color:active===id?PURPLE:'rgba(255,255,255,.58)',borderBottom:active===id?`2px solid ${PURPLE}`:'2px solid transparent',paddingBottom:2}}>
                {label}
              </button>
            ))}
          </div>
        )}
        {scrolled&&(
          <div style={{position:'relative'}}>
            <button className="hbr" onClick={()=>setMobileOpen(o=>!o)}
              style={{width:40,height:40,display:'flex',alignItems:'center',justifyContent:'center',borderRadius:8,
                background:'rgba(124,58,237,.12)',border:`1px solid rgba(124,58,237,.25)`,color:'#fff'}}>
              {mobileOpen?<X size={20}/>:<Menu size={20}/>}
            </button>
            {mobileOpen&&(
              <div className="mobileMenu" style={{position:'absolute',right:0,top:48,background:'rgba(8,6,22,.97)',
                border:`1px solid rgba(124,58,237,.22)`,borderRadius:14,overflow:'hidden',minWidth:190,
                boxShadow:'0 12px 40px rgba(0,0,0,.5)'}}>
                {navLinks.map(([id,label])=>(
                  <button key={id} onClick={()=>scrollTo(id)}
                    style={{display:'flex',alignItems:'center',width:'100%',padding:'12px 20px',
                      background:active===id?'rgba(124,58,237,.18)':'transparent',
                      border:'none',borderBottom:`1px solid ${BORDER}`,
                      color:active===id?PURPLE:'rgba(255,255,255,.7)',
                      fontSize:14,fontFamily:'inherit',cursor:'pointer',transition:'all .18s',textAlign:'left'}}>
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* ═══ HOME ══════════════════════════════════════════════ */}
      <section id="home" style={{position:'relative',minHeight:'100vh',display:'flex',
        flexDirection:'row',alignItems:'center',justifyContent:'space-between',overflow:'visible',zIndex:1,padding:'80px 5vw 60px',gap:20}}>
        <MDottedWave/>
        <div style={{position:'relative',zIndex:2,maxWidth:560,flex:'1 1 0',display:'flex',flexDirection:'column',gap:22}}>

          <div style={{display:'inline-flex',alignItems:'center',gap:8,
            background:'rgba(124,58,237,.1)',border:`1px solid rgba(124,58,237,.22)`,
            borderRadius:100,padding:'6px 16px',width:'fit-content'}}>
            <Zap size={13} color={PURPLE}/>
            <span style={{fontSize:13,color:PURPLE,fontWeight:500}}>Turning ideas into magic ✦</span>
          </div>

          <div>
            <h1 style={{...H,fontSize:'clamp(44px,5.5vw,82px)',lineHeight:1.04,letterSpacing:'-0.03em'}}>Sihle</h1>
            <h1 style={{...H,fontSize:'clamp(44px,5.5vw,82px)',lineHeight:1.04,color:PURPLE,letterSpacing:'-0.03em'}}>Dladla.</h1>
          </div>

          <TypingSlogan/>

          {/* Role containers */}
          <div style={{display:'flex',flexWrap:'wrap',gap:10}}>
            {[
              {label:'Cloud Engineer',          icon:<Globe size={13}/>,  c:'#FF9900'},
              {label:'Cybersecurity Enthusiast', icon:<Shield size={13}/>,c:'#ec4899'},
              {label:'Backend Developer',        icon:<Code2 size={13}/>,  c:'#06b6d4'},
              {label:'AI / Machine Learning',    icon:<Sparkles size={13}/>,c:'#a855f7'},
            ].map((r,i)=>(
              <div key={i} style={{display:'inline-flex',alignItems:'center',gap:7,fontSize:13,fontWeight:500,
                color:r.c,background:`${r.c}12`,
                border:`1px solid ${r.c}35`,borderRadius:100,padding:'7px 16px'}}>
                <span style={{color:r.c}}>{r.icon}</span>{r.label}
              </div>
            ))}
          </div>

          <div className="btns-row" style={{display:'flex',gap:14,flexWrap:'wrap'}}>
            <LiquidBtn primary onClick={()=>scrollTo('portfolio')}><Code2 size={15}/>Projects</LiquidBtn>
            <LiquidBtn onClick={()=>scrollTo('contact')}><Mail size={15}/>Contact</LiquidBtn>
            <LiquidBtn onClick={()=>scrollTo('techstack')}><Layers size={15}/>Tech Stack</LiquidBtn>
          </div>

          <div style={{display:'flex',gap:10}}>
            {[
              {ic:<Github size={16}/>, href:ME.github},
              {ic:<Linkedin size={16}/>, href:ME.linkedin},
              {ic:<Mail size={16}/>, href:`mailto:${ME.email}`},
              {ic:<Globe size={16}/>, href:ME.website},
            ].map((s,i)=>(
              <a key={i} href={s.href} target="_blank" rel="noreferrer" className="soc"
                style={{display:'flex',alignItems:'center',justifyContent:'center',width:42,height:42,
                  border:`1px solid ${BORDER}`,borderRadius:9,background:'rgba(255,255,255,.025)',
                  color:'rgba(255,255,255,.5)',textDecoration:'none'}}>{s.ic}</a>
            ))}
          </div>
        </div>
        {/* Right: JARVIS Orb */}
        <div className="hud-wrap" style={{position:'relative',zIndex:2,flexShrink:0}}>
          <MJarvisOrb/>
        </div>
      </section>

      {/* ═══ ABOUT ═════════════════════════════════════════════ */}
      <section id="about" style={{position:'relative',minHeight:'100vh',padding:'110px 5vw 80px',
        display:'flex',alignItems:'center',justifyContent:'center',zIndex:1}}>
        <div style={{maxWidth:1100,width:'100%'}}>

          <div style={{textAlign:'center',marginBottom:44}}>
            <div className="reveal d1" style={{display:'inline-flex',alignItems:'center',gap:8,
              background:'rgba(124,58,237,.1)',border:`1px solid rgba(124,58,237,.2)`,
              borderRadius:100,padding:'5px 14px',marginBottom:20}}>
              <User size={13} color={PURPLE}/>
              <span style={{fontSize:12,color:PURPLE}}>About Me</span>
            </div>
            <h2 className="reveal d2" style={{...H,fontSize:'clamp(34px,4vw,54px)'}}>
              About <span style={{color:PURPLE}}>Me</span>
            </h2>
          </div>

          <div className="about-grid">
            {/* profile card */}
            <div className="reveal-left d3">
              <aside className="lgx about-card" data-tilt="5" onPointerMove={glassMove} onPointerLeave={glassLeave}>
                <div className="about-mono" aria-hidden="true"><span>SD</span></div>
                <h3 style={{...H,fontSize:24,marginBottom:4}}>{ME.name}</h3>
                <p style={{fontSize:13.5,color:'#c4b5fd',fontWeight:500,marginBottom:20}}>{ME.title}</p>

                <div className="about-cred">
                  <span className="about-cred-ic"><GraduationCap size={20}/></span>
                  <span style={{minWidth:0}}>
                    <span className="about-cred-k">Advanced Diploma Holder</span>
                    <span className="about-cred-v">ICT (Applications Development)</span>
                    <span className="about-cred-s">University of Mpumalanga</span>
                  </span>
                </div>

                <ul className="about-facts">
                  <li><i className="lg-live"/>{ME.status}</li>
                  <li><MapPin size={14}/>{ME.location}</li>
                  <li><Award size={14}/>{CERTS.length} industry certifications</li>
                </ul>

                <p className="about-stat-l" style={{marginBottom:10}}>Core stack</p>
                <div className="about-pills">
                  {ME.pills.map(p=><span key={p}>{p}</span>)}
                </div>

                <div className="about-actions">
                  <a href="https://drive.google.com/file/d/1sQxwJchBAGskAiOTdWV50guX8s4il47C/view?usp=sharing"
                    target="_blank" rel="noreferrer" className="lg-send ready" style={{textDecoration:'none'}}>
                    <Download size={15}/>Download CV
                  </a>
                  <button type="button" className="lg-send" onClick={()=>{setTab('projects');scrollTo('portfolio')}}>
                    <Code2 size={15}/>View Projects
                  </button>
                </div>
              </aside>
            </div>

            {/* story + focus */}
            <div className="reveal-right d3 about-main">
              <div className="lgx about-copy" data-tilt="0" onPointerMove={glassMove} onPointerLeave={glassLeave}>
                {ABOUT_COPY.map((para,i)=>(
                  <p key={i} className={i===0?'about-lead':''}>{para}</p>
                ))}
              </div>

              <div className="about-focus">
                {ABOUT_FOCUS.map(({Icon,title,sub,c})=>(
                  <div key={title} className="lgx about-tile" data-tilt="10" style={{'--c':c}}
                    onPointerMove={glassMove} onPointerLeave={glassLeave}>
                    <span className="about-tile-ic"><Icon size={18}/></span>
                    <span style={{minWidth:0}}>
                      <span className="about-tile-t">{title}</span>
                      <span className="about-tile-s">{sub}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* stats */}
          <div className="about-stats">
            {[
              {Icon:Code2,         c:PURPLE, n:`${PROJECTS.length}+`, label:'Projects built',     sub:'Web · Security · Emergency', go:()=>{setTab('projects');scrollTo('portfolio')}, cta:'See projects'},
              {Icon:Award,         c:TEAL,   n:`${CERTS.length}`,     label:'Certifications',     sub:'Azure · AWS · Google · Cisco', go:()=>{setTab('certs');scrollTo('portfolio')}, cta:'See certificates'},
              {Icon:GraduationCap, c:'#f59e0b', n:'2',                label:'Qualifications',     sub:'Diploma · Advanced Diploma', go:()=>scrollTo('timeline'), cta:'See journey'},
              {Icon:Globe,         c:PINK,   n:'3',                   label:'Years experience',   sub:'Continuously growing', go:()=>scrollTo('timeline'), cta:'See journey'},
            ].map((s,i)=>(
              <div key={s.label} className={`reveal d${i+3}`}>
                <button type="button" onClick={s.go} className="lgx about-stat" data-tilt="8" style={{'--c':s.c}}
                  onPointerMove={glassMove} onPointerLeave={glassLeave} aria-label={`${s.n} ${s.label}: ${s.cta}`}>
                  <span style={{display:'flex',alignItems:'center',justifyContent:'space-between',marginBottom:14}}>
                    <span className="about-tile-ic"><s.Icon size={18}/></span>
                    <span style={{...H,fontSize:30}}>{s.n}</span>
                  </span>
                  <span className="about-stat-l">{s.label}</span>
                  <span className="about-stat-s">{s.sub}</span>
                  <span className="about-stat-cta">{s.cta} <ArrowRight size={13}/></span>
                </button>
              </div>
            ))}
          </div>

        </div>
      </section>

      <MTimelineSection/>

      {/* ═══ TECH STACK ════════════════════════════════════════ */}
      <section id="techstack" style={{position:'relative',minHeight:'100vh',padding:'110px 5vw 80px',
        display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',zIndex:1}}>

        <div style={{textAlign:'center',marginBottom:56}}>
          <div className="reveal d1" style={{display:'inline-flex',alignItems:'center',gap:8,
            background:'rgba(124,58,237,.1)',border:`1px solid rgba(124,58,237,.2)`,
            borderRadius:100,padding:'5px 14px',marginBottom:20}}>
            <Layers size={13} color={PURPLE}/>
            <span style={{fontSize:12,color:PURPLE}}>Technologies</span>
          </div>
          <h2 className="reveal d2" style={{...H,fontSize:'clamp(34px,4vw,54px)',marginBottom:14}}>
            My <span style={{color:PURPLE}}>Tech Stack</span>
          </h2>
          <p className="reveal d3" style={{fontSize:15,color:'rgba(255,255,255,.42)',maxWidth:480,margin:'0 auto'}}>
            Move your cursor to spin the planet. Explore the full constellation of tools I work with.
          </p>
        </div>

        <div className="reveal-scale d3"><MTechSphere/></div>

        {/* Category legend */}
        <div className="reveal d5" style={{display:'flex',flexWrap:'wrap',gap:10,justifyContent:'center',marginTop:52,maxWidth:760}}>
          {STACK_LEGEND.map((cat,i)=>{
            const Icon = cat.icon
            return (
            <div key={i} style={{display:'flex',alignItems:'center',gap:6,
              background:'rgba(255,255,255,.025)',border:`1px solid ${BORDER}`,
              borderRadius:100,padding:'7px 14px',fontSize:12.5,color:'rgba(255,255,255,.62)',backdropFilter:'blur(8px)'}}>
              <Icon size={14} color={cat.c} style={{flexShrink:0}}/>
              {cat.label}
            </div>
          )})}
        </div>
      </section>

      {/* ═══ PORTFOLIO ═════════════════════════════════════════ */}
      <section id="portfolio" style={{position:'relative',minHeight:'100vh',padding:'110px 5vw 80px',
        display:'flex',flexDirection:'column',alignItems:'center',zIndex:1}}>
        <div style={{maxWidth:1100,width:'100%'}}>

          <div style={{textAlign:'center',marginBottom:52}}>
            <h2 className="reveal d1" style={{...H,fontSize:'clamp(30px,4vw,52px)',marginBottom:14}}>
              Portfolio <span style={{color:PURPLE}}>Showcase</span>
            </h2>
            <p className="reveal d2" style={{fontSize:15,color:'rgba(255,255,255,.42)',maxWidth:540,margin:'0 auto'}}>
              Explore my journey through projects, certifications, and technical expertise. Each section represents a milestone in my continuous learning path.
            </p>
          </div>

          {/* Tab bar */}
          <div className="reveal d3" style={{marginBottom:34}}>
            <div className="lg-tabs tab-bar" role="tablist" aria-label="Portfolio sections" onKeyDown={onTabKey}>
              <span className="lg-tabs-ind" style={{transform:`translateX(${tabIdx*100}%)`}}/>
              {SHOWCASE_TABS.map(([id,label,Ic,count],i)=>(
                <button key={id} ref={el=>tabRefs.current[i]=el} role="tab" aria-selected={tab===id}
                  tabIndex={tab===id?0:-1} className={`lg-tab ${tab===id?'on':''}`} onClick={()=>setTab(id)}>
                  <Ic size={15}/> {label} <span className="lg-count">{count}</span>
                </button>
              ))}
            </div>
          </div>

          {/* PROJECTS */}
          {tab==='projects'&&(
            <div className="tab-panel" key="projects" role="tabpanel">
              <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))',gap:22}}>
                {PROJECTS.map((p,i)=><MProjectCard key={i} p={p} delay={i+3}/>)}
              </div>
              <div className="reveal d5" style={{textAlign:'center',marginTop:36}}>
                <a href="https://github.com/letroy969?tab=repositories" target="_blank" rel="noreferrer"
                  style={{textDecoration:'none',display:'inline-flex',alignItems:'center',gap:9,
                    padding:'13px 28px',background:'rgba(255,255,255,.03)',
                    border:`1px solid rgba(124,58,237,.3)`,borderRadius:100,
                    color:'rgba(255,255,255,.8)',fontSize:14,fontWeight:500,
                    transition:'all .25s',cursor:'pointer'}}
                  onMouseEnter={e=>{e.currentTarget.style.background='rgba(124,58,237,.12)';e.currentTarget.style.borderColor='rgba(124,58,237,.55)'}}
                  onMouseLeave={e=>{e.currentTarget.style.background='rgba(255,255,255,.03)';e.currentTarget.style.borderColor='rgba(124,58,237,.3)'}}>
                  <Github size={16} color={PURPLE}/>
                  Explore more of my projects
                  <ArrowRight size={15} color={PURPLE}/>
                </a>
              </div>
            </div>
          )}

          {/* CERTIFICATES */}
          {tab==='certs'&&(
            <div className="tab-panel" key="certs" role="tabpanel">
              <div style={{display:'flex',flexWrap:'wrap',gap:8,justifyContent:'center',marginBottom:26}}>
                {certLevels.map(l=>(
                  <button key={l} className={`lg-chip ${certFilter===l?'on':''}`} aria-pressed={certFilter===l} onClick={()=>setCertFilter(l)}>
                    {l}<i>{l==='All'?CERTS.length:CERTS.filter(c=>c.level===l).length}</i>
                  </button>
                ))}
              </div>
              <div key={certFilter} className="cert-grid tab-panel" style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))',gap:16}}>
                {visibleCerts.map((c,i)=><MCertCard key={c.name} c={c} delay={Math.min(i+2,6)} onOpen={setLightboxCert}/>)}
              </div>
              <p style={{textAlign:'center',fontSize:12.5,color:'rgba(255,255,255,.35)',marginTop:22}}>
                Tap any certificate to view it full-size · press Esc to close
              </p>
            </div>
          )}

          {/* TECH STACK GRID */}
          {tab==='tech'&&(
            <div className="tab-panel" key="tech" role="tabpanel">
              <div style={{display:'flex',justifyContent:'center',marginBottom:26}}>
                <label className="lg-search">
                  <Search size={16} color="rgba(255,255,255,.45)"/>
                  <input value={techQuery} onChange={e=>setTechQuery(e.target.value)} placeholder={`Search ${STACK_GRID.length} technologies…`} aria-label="Search technologies"/>
                  {techQuery&&(
                    <button onClick={()=>setTechQuery('')} aria-label="Clear search"
                      style={{background:'rgba(255,255,255,.08)',border:'none',borderRadius:8,width:26,height:26,cursor:'pointer',color:'#fff',display:'flex',alignItems:'center',justifyContent:'center'}}>
                      <X size={13}/>
                    </button>
                  )}
                </label>
              </div>
              {visibleTech.length?(
                <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))',gap:16}}>
                  {visibleTech.map((t,i)=><MTechIconCard key={t.name} t={t} delay={Math.min((i%6)+1,6)} idx={i}/>)}
                </div>
              ):(
                <p style={{textAlign:'center',color:'rgba(255,255,255,.45)',fontSize:14,padding:'40px 0'}}>
                  No technologies match “{techQuery}”.
                </p>
              )}
            </div>
          )}
        </div>
      </section>

      <ContactSection/>

      <CertLightbox cert={lightboxCert} onClose={()=>setLightboxCert(null)}/>
      <MChatBot/>
    </div>
  )
}
