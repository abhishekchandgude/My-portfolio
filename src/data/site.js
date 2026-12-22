import {
  Brain,
  Cloud,
  Code2,
  Database,
  Gauge,
  Github,
  Globe,
  Layout,
  Linkedin,
  Mail,
  PenTool,
  Plug,
  Server,
  Shield,
  Terminal,
} from "lucide-react";

export const site = {
  name: "Abhishek Chandgude",
  firstName: "Abhishek",
  role: "Frontend / Full Stack Developer",
  headline: "I build fast, secure and polished web applications.",
  tagline: "Modern UI. Fast apps. Clean code.",
  location: "Thane, India",
  email: "abhichandgude75@gmail.com",
  phone: "+91 84594 24130",
  resumeUrl: "/resume.pdf", // put your PDF at /public/resume.pdf
  careerStart: "2025-04", // start of internship — used for "years of experience"
  available: true,

  socials: [
    { label: "Email", href: "mailto:abhichandgude75@gmail.com", Icon: Mail },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abhishek-chandgude-3b6a38297/",
      Icon: Linkedin,
    },
    { label: "GitHub", href: "", Icon: Github }, // set to your GitHub profile URL
    { label: "Naukri", href: "", Icon: Globe }, // set to your Naukri profile URL
  ],

  summary:
    "Frontend Developer with strong expertise in React.js, Next.js, JavaScript and RESTful APIs. I build responsive, high-performance web applications with a focus on clean component architecture, secure API integration and great user experience.",
  about: [
    "I'm a Software Developer at AINXT Technovision, where I build customer and admin dashboards, integrate REST APIs and help ship cloud-deployed web products.",
    "My background in Computer Science and a genuine interest in application security mean I care about more than how an interface looks — I care about how it performs, how it handles failure, and how it protects user data.",
  ],
  objective:
    "To join a product-focused team where I can build high-quality interfaces, integrate APIs securely, and continuously improve performance, accessibility and user experience.",

  skills: {
    groups: [
      {
        title: "Frontend",
        Icon: Code2,
        items: ["HTML", "CSS", "JavaScript", "React.js", "Next.js", "Tailwind CSS", "Bootstrap"],
      },
      {
        title: "Backend",
        Icon: Server,
        items: ["Node.js", "Java", "Spring Boot", "REST APIs"],
      },
      {
        title: "Database",
        Icon: Database,
        items: ["MySQL"],
      },
      {
        title: "Cloud & Tools",
        Icon: Cloud,
        items: ["GitHub", "AWS Lambda"],
      },
      {
        title: "Security",
        Icon: Shield,
        items: [
          "Secure Coding",
          "OWASP Top 10",
          "Authentication Basics",
          "API Security",
          "Data Protection & Encryption",
          "Secure Deployment & CI/CD",
          "Networking (TCP/IP, HTTP/S, DNS)",
          "Linux & Nmap Basics",
        ],
      },
      {
        title: "Workflow",
        Icon: Terminal,
        items: [
          "Component-driven UI",
          "Git & Version Control",
          "Code Reviews",
          "Debugging",
          "Agile Collaboration",
          "Testing Mindset",
        ],
      },
      {
        title: "AI Tools",
        Icon: Brain,
        items: ["ChatGPT", "GitHub Copilot", "Google Gemini", "Claude", "Cursor", "Antigravity"],
      },
    ],
  },

  experience: [
    {
      title: "Software Developer",
      company: "AINXT Technovision",
      period: "Jul 2025 — Present",
      type: "Full-time",
      bullets: [
        "Develop responsive, high-performance web interfaces with React and Next.js.",
        "Build customer and admin dashboards using reusable, scalable UI components.",
        "Integrate REST APIs with robust loading, empty and error states.",
        "Contribute to cloud-based deployment workflows.",
      ],
      stack: ["Next.js", "React.js", "Tailwind CSS", "REST APIs", "AWS"],
    },
    {
      title: "Software Developer Intern",
      company: "AINXT Technovision",
      period: "3 Months",
      type: "Internship",
      bullets: [
        "Contributed to feature delivery and bug fixing across web products.",
        "Worked closely with senior developers, following code review and best practices.",
      ],
      stack: ["JavaScript", "React.js", "Git"],
    },
  ],

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institute: "Sandip University",
      completed: "2025",
    },
    {
      degree: "Diploma in Computer Engineering",
      institute: "Gautam Polytechnic Institute, Kolpewadi",
      completed: "2022",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institute: "Marutirav Dagdugi Tidke Patil Vidyalay, Chas (Nali)",
      completed: "2018",
    },
  ],

  featuredProject: {
    title: "PeppyKit",
    subtitle: "Free, private tools for everyday work",
    url: "https://peppykit.com",
    description:
      "A growing suite of free online utilities that run entirely in the browser — no uploads, no sign-up and no usage limits. Your data never leaves your device.",
    highlights: ["100% client-side processing", "No sign-up, no limits", "17 tools and growing"],
    comingSoon: ["Image Compressor", "PDF Tools", "Invoice Generator"],
    toolGroups: [
      {
        title: "Developer tools",
        tools: [
          { name: "JWT Decoder", path: "/jwt-decoder", desc: "Decode tokens with readable expiry and security warnings" },
          { name: "JSON Formatter", path: "/json-formatter", desc: "Format, validate and minify JSON" },
          { name: "cURL to Code", path: "/curl-converter", desc: "Convert curl to fetch or Python requests" },
          { name: "Regex Tester", path: "/regex-tester", desc: "Live testing with plain-English explanations" },
          { name: "UUID Generator", path: "/uuid-generator", desc: "Generate and validate UUID v4 / v7" },
          { name: "Hash Generator", path: "/hash-generator", desc: "MD5, SHA and HMAC for text or files" },
          { name: "Timestamp Converter", path: "/timestamp-converter", desc: "Unix time ⇄ dates in any time zone" },
          { name: "URL Encoder / Decoder", path: "/url-encoder", desc: "Encode, decode and edit query params" },
          { name: "Diff Checker", path: "/diff-checker", desc: "Line and word-level text comparison" },
        ],
      },
      {
        title: "Base64 tools",
        tools: [
          { name: "Base64 to Image", path: "/base64-to-image", desc: "Preview and download decoded images" },
          { name: "Base64 to Audio", path: "/base64-to-audio", desc: "Play and save decoded audio" },
          { name: "Base64 to Video", path: "/base64-to-video", desc: "Play and save decoded video" },
          { name: "Base64 to File", path: "/base64-to-file", desc: "Decode with automatic type detection" },
          { name: "Image to Base64", path: "/image-to-base64", desc: "Data URI, HTML or CSS output" },
          { name: "Audio to Base64", path: "/audio-to-base64", desc: "Encode MP3, WAV, OGG or M4A" },
          { name: "Video to Base64", path: "/video-to-base64", desc: "Encode MP4, WebM or MOV" },
          { name: "File to Base64", path: "/file-to-base64", desc: "Standard, URL-safe or JSON output" },
        ],
      },
    ],
  },

  projects: [
    {
      title: "CodeBuddy AI",
      subtitle: "Smart Coding Assistant",
      description:
        "An AI-powered coding assistant built with React and Node.js, integrated with the Groq API for fast, intelligent answers to programming questions.",
      stack: ["React.js", "Node.js", "Express.js", "Groq API", "Tailwind CSS", "Vercel"],
      github: "",
      live: "https://code-buddy-rho-ivory.vercel.app/",
      highlights: [
        "Real-time chat interface with fast responses",
        "Support for multiple AI models",
        "Fully responsive design, deployed on Vercel",
      ],
    },
    {
      title: "Enterprise Dashboard Ecosystem",
      subtitle: "Customer & Admin Platform",
      description:
        "A multi-module platform for customers and administrators featuring profile management, admin configuration and data-rich dashboard UI.",
      stack: ["Next.js", "Tailwind CSS", "REST APIs"],
      github: "",
      live: "",
      highlights: [
        "Role-based dashboards for customers and admins",
        "Clean, responsive UI built from scalable components",
        "API-driven data flows following secure practices",
      ],
    },
  ],

  services: [
    {
      title: "Responsive UI Development",
      Icon: Layout,
      detail: "Mobile-first interfaces that look and work great on every screen size.",
      points: [
        "Consistent spacing and layout across breakpoints",
        "Reusable components for fast feature delivery",
        "Accessible, semantic markup",
      ],
    },
    {
      title: "API Integration",
      Icon: Plug,
      detail: "Clean, reliable integration of REST APIs into the frontend.",
      points: [
        "Structured service layer with clean request handling",
        "Loading, empty and error states for a reliable UX",
        "Secure token handling and input validation",
      ],
    },
    {
      title: "Design to Code",
      Icon: PenTool,
      detail: "Accurate, pixel-aware implementation of Figma designs in React.",
      points: [
        "Faithful typography, spacing and visual hierarchy",
        "Componentised approach that scales",
        "Smooth, purposeful micro-interactions",
      ],
    },
    {
      title: "Performance Optimization",
      Icon: Gauge,
      detail: "Faster loads, fewer re-renders and a smoother user experience.",
      points: [
        "Reduced unnecessary re-renders via better state handling",
        "Optimised assets and rendering path",
        "Improved perceived responsiveness",
      ],
    },
  ],
};
