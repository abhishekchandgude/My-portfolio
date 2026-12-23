import {
  Braces,
  Briefcase,
  Brain,
  Cloud,
  Code2,
  Database,
  Gauge,
  FileText,
  Github,
  Globe,
  Heart,
  Image,
  Keyboard,
  Layout,
  Linkedin,
  Mail,
  PenTool,
  Plug,
  Server,
  Shield,
  Terminal,
  Video,
} from "lucide-react";

export const site = {
  name: "Abhishek Chandgude",
  firstName: "Abhishek",
  role: "Full Stack Developer | Python & JavaScript",
  headline: "I build scalable web apps and secure REST APIs.",
  tagline: "Modern UI. Fast apps. Clean code.",
  location: "Thane, India",
  email: "abhichandgude75@gmail.com",
  phone: "+91 84594 24130",
  showPhone: false, // a public phone number attracts spam calls; set to true to show it in Contact
  resumeUrl: "/resume.pdf", // put your PDF at /public/resume.pdf
  careerStart: "2025-04", // start of internship — used for "years of experience"
  available: true,
  testsCount: "2,000+", // automated unit + browser tests across the PeppyKit sites

  socials: [
    { label: "Email", href: "mailto:abhichandgude75@gmail.com", Icon: Mail },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/abhishek-chandgude-3b6a38297/",
      Icon: Linkedin,
    },
    { label: "GitHub", href: "https://github.com/abhishekchandgude", Icon: Github },
    { label: "Naukri", href: "", Icon: Globe }, // set to your Naukri profile URL
  ],

  summary:
    "Full Stack Developer building scalable SaaS applications, including an e-commerce platform, with Python (FastAPI, Django, Flask), React.js, Next.js and Node.js. Skilled in REST API design, MySQL and PostgreSQL, AWS cloud deployment and CI/CD automation.",
  about: [
    "I'm a Full Stack Developer at AI NXT Technovations Pvt. Ltd., working on a SaaS e-commerce platform: the customer-facing storefront in Next.js, React.js and TypeScript, and backend REST APIs in Python FastAPI and Node.js.",
    "I have a strong foundation in Python scripting, data handling with Pandas and NumPy, and unit testing with pytest. I work in Agile teams and care about performance, SEO, accessibility and code quality.",
    "My background in Computer Science and a genuine interest in application security mean I care about more than how an interface looks — I care about how it performs, how it handles failure, and how it protects user data.",
    "Outside work, I solve problems on LeetCode and HackerRank, with a focus on Python-based Data Structures & Algorithms.",
  ],
  objective:
    "To join a product-focused team where I can build full-stack features end to end — from secure REST APIs to fast, accessible interfaces — and keep improving performance and user experience.",

  skills: {
    groups: [
      {
        title: "Languages & Frontend",
        Icon: Code2,
        items: [
          "Python",
          "JavaScript (ES6+)",
          "TypeScript",
          "SQL",
          "HTML5",
          "CSS3",
          "React.js",
          "Next.js",
          "Angular",
          "Tailwind CSS",
          "Redux Toolkit",
          "SPA / SSR / SSG",
          "Responsive Design",
          "SEO",
        ],
      },
      {
        title: "Python & Backend",
        Icon: Server,
        items: [
          "FastAPI",
          "Django",
          "Flask",
          "Node.js",
          "Express.js",
          "REST APIs",
          "Microservices",
          "SQLAlchemy",
          "JWT Authentication",
          "Pandas",
          "NumPy",
          "pytest",
        ],
      },
      {
        title: "Database",
        Icon: Database,
        items: ["MySQL", "PostgreSQL", "Database Design", "Query Optimization"],
      },
      {
        title: "Cloud & DevOps",
        Icon: Cloud,
        wide: false, // one column, so the cards fill each row: Backend+Database, Cloud+Security, Tools+AI
        items: [
          "AWS Amplify",
          "AWS EC2",
          "AWS S3",
          "AWS Lambda",
          "AWS CloudFront",
          "Docker",
          "CI/CD",
          "Serverless Architecture",
        ],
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
        title: "Tools & Practices",
        Icon: Terminal,
        items: [
          "Git",
          "GitHub",
          "Jira",
          "Postman",
          "Agile / Scrum",
          "Python Automation Scripts",
          "Code Splitting",
          "WCAG Accessibility",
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
      title: "Full Stack Developer",
      company: "AI NXT Technovations Pvt. Ltd.",
      period: "Jul 2025 — Present",
      type: "Full-time",
      bullets: [
        "Full-stack contributor on a SaaS e-commerce platform — building the customer-facing storefront UI (Next.js, React.js, TypeScript) and backend REST APIs (Python FastAPI, Node.js).",
        "Build scalable web apps and secure REST APIs with JWT authentication, using MySQL and PostgreSQL.",
        "Develop responsive dashboards and manage AWS Amplify CI/CD pipelines (Lambda, S3, CloudFront).",
        "Improve application performance, SEO and code quality using Agile best practices.",
      ],
      stack: ["Next.js", "React.js", "TypeScript", "Python", "FastAPI", "Node.js", "MySQL", "PostgreSQL", "AWS Amplify"],
    },
    {
      title: "Software Developer Intern",
      company: "AI NXT Technovations Pvt. Ltd.",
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
      institute: "Sandip University, Nashik",
      score: "CGPA: 8.0",
      completed: "2025",
    },
    {
      degree: "Diploma in Computer Engineering",
      institute: "Gautam Polytechnic, Kopargaon",
      score: "70.23%",
      completed: "2022",
    },
    {
      degree: "Secondary School Certificate (SSC)",
      institute: "Marutirav Dagdugi Tidke Patil Vidyalay, Chas (Nali)",
      completed: "2018",
    },
  ],

  certifications: [
    { name: "Building with the Claude API", issuer: "Anthropic", year: "2026" },
    { name: "AI Fluency: Framework & Foundations", issuer: "Anthropic", year: "2026" },
    {
      name: "Cloud 101, Claude Code 101, Claude Code in Action, Intro to Claude Co-Work",
      issuer: "Anthropic",
      year: "2026",
    },
    { name: "ProAzure MSBTE Training — Python, PHP, WordPress, RPA", issuer: "Score: 80%", year: "" },
  ],

  featuredProject: {
    title: "PeppyKit",
    subtitle: "Free, private tools for everyday work",
    url: "https://peppykit.com",
    description:
      "A growing suite of free online utilities that run entirely in the browser — no uploads, no sign-up and no usage limits. Files and text are processed on your device and never uploaded.",
    highlights: ["8 live sites, 80+ free tools", "Client-side processing: files are never uploaded", "No sign-up, no limits"],
    comingSoon: ["Invoice Generator", "Excel Tools"],
    // A short case study, shown under the featured project.
    caseStudy: {
      problem:
        "Most free online tools upload your files to their servers, ask you to sign up, or hide limits behind a payment. That is slow, and risky for private documents like ID cards, resumes and contracts.",
      approach: [
        "Files are processed in the browser, so they never leave the device. Heavy jobs, like AI background removal and HEIC conversion, run on WebAssembly.",
        "Strict security headers on every site (Content Security Policy and Trusted Types), so pages cannot load or send anything unexpected.",
        "2,000+ automated unit and browser tests (Vitest and Playwright) run before every release.",
        "Every page has a how-to guide, FAQs and structured data for search engines, and the sites link to each other.",
      ],
      results: [
        "8 live sites and 80+ tools, designed, built, tested and deployed solo",
        "Pages indexed by Google, with the first search visitors arriving",
        "No servers to run for file processing, so hosting stays cheap as traffic grows",
      ],
    },
    // The other live PeppyKit sites (peppykit.com itself is the featured project above).
    liveSites: [
      {
        name: "PDF Tools",
        url: "https://pdf.peppykit.com",
        Icon: FileText,
        image: "/screens/pdf.jpg",
        tools: 18,
        desc: "Merge, split, compress, sign, protect and convert PDFs to and from Word, Excel and JPG.",
        popular: [
          { name: "Merge PDF", path: "/merge-pdf" },
          { name: "Compress PDF", path: "/compress-pdf" },
          { name: "PDF to Word", path: "/pdf-to-word" },
        ],
      },
      {
        name: "Image Tools",
        url: "https://image.peppykit.com",
        Icon: Image,
        image: "/screens/image.jpg",
        tools: 16,
        desc: "Compress, resize, crop and convert images, remove backgrounds and EXIF data, make GIFs.",
        popular: [
          { name: "Compress to KB", path: "/compress-image-to-kb" },
          { name: "Remove Background", path: "/remove-background" },
          { name: "HEIC to JPG", path: "/heic-to-jpg" },
        ],
      },
      {
        name: "Video Tools",
        url: "https://video.peppykit.com",
        Icon: Video,
        image: "/screens/video.jpg",
        tools: 6,
        desc: "Trim, compress and mute videos, and turn them into MP3, GIF or images, with no upload and no watermark.",
        popular: [
          { name: "Video to MP3", path: "/video-to-mp3" },
          { name: "Video Compressor", path: "/video-compressor" },
          { name: "Trim Video", path: "/trim-video" },
        ],
      },
      {
        name: "Marriage Biodata Maker",
        url: "https://biodata.peppykit.com",
        Icon: Heart,
        image: "/screens/biodata.jpg",
        tools: 5,
        desc: "Marriage and job biodata with photo as PDF or image, plus Rashi, age and height tools.",
        popular: [
          { name: "Marriage Biodata", path: "/" },
          { name: "Job Biodata", path: "/job-biodata" },
          { name: "Rashi Finder", path: "/rashi-nakshatra" },
        ],
      },
      {
        name: "Resume Maker",
        url: "https://resume.peppykit.com",
        Icon: Briefcase,
        image: "/screens/resume.jpg",
        tools: 1,
        desc: "ATS-friendly resume builder with live preview, one-page PDF export and a job-match checker.",
        popular: [{ name: "Build a resume", path: "/" }],
      },
      {
        name: "Typing Test & Games",
        url: "https://typing.peppykit.com",
        Icon: Keyboard,
        image: "/screens/typing.jpg",
        tools: 10,
        desc: "WPM tests, typing lessons, a code typing test, Typing Race and Falling Words games.",
        popular: [
          { name: "Typing Test", path: "/" },
          { name: "Typing Race", path: "/typing-race" },
          { name: "Keyboard Tester", path: "/keyboard-tester" },
        ],
      },
      {
        name: "Developer Converters",
        url: "https://convert.peppykit.com",
        Icon: Braces,
        image: "/screens/convert.jpg",
        tools: 9,
        desc: "JSON, CSV and YAML converters, SQL formatter, cron parser, chmod and subnet calculators.",
        popular: [
          { name: "JSON to CSV", path: "/json-to-csv" },
          { name: "SQL Formatter", path: "/sql-formatter" },
          { name: "Cron Parser", path: "/cron-expression" },
        ],
      },
    ],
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
      title: "JWT Decoder with Security Checks",
      subtitle: "Application security tool",
      description:
        "Decodes JSON Web Tokens in the browser and flags risky tokens with plain-English warnings, so developers catch authentication mistakes before they ship. Tokens never leave the page.",
      stack: ["TypeScript", "Vite", "Vitest", "Playwright"],
      github: "",
      live: "https://peppykit.com/jwt-decoder",
      image: "/screens/jwt.jpg",
      highlights: [
        'Flags unsigned tokens (alg "none") that anyone can forge',
        "Warns about tokens that never expire, have expired or are not valid yet",
        'Spots keys the token supplies itself ("jwk") and remote key URLs ("jku" / "x5u")',
      ],
    },
    {
      title: "CodeBuddy AI",
      subtitle: "Smart Coding Assistant",
      description:
        "An AI-powered coding assistant built with React and Node.js, integrated with the Groq API for fast, intelligent answers to programming questions.",
      stack: ["React.js", "Node.js", "Express.js", "Groq API", "Tailwind CSS", "Vercel"],
      github: "",
      live: "https://code-buddy-rho-ivory.vercel.app/",
      image: "/screens/codebuddy.jpg",
      highlights: [
        "Real-time chat interface with fast responses",
        "Support for multiple AI models",
        "Fully responsive design, deployed on Vercel",
      ],
    },
    {
      title: "Customer & Admin Management Dashboard",
      subtitle: "Customer & Admin Platform",
      description:
        "Role-based dashboards for customers and administrators, backed by authenticated REST APIs, with profile management, admin configuration and data-rich dashboard UI.",
      stack: ["Next.js", "TypeScript", "MySQL", "Tailwind CSS", "REST APIs"],
      github: "",
      live: "",
      highlights: [
        "Role-based dashboards for customers and admins",
        "Authenticated REST APIs",
        "Lazy loading for faster pages",
      ],
    },
    {
      title: "SDK Integration Platform",
      subtitle: "Third-party SDK integration",
      description:
        "A secure REST API platform that lets third parties integrate an SDK, with automated testing and monitoring.",
      stack: ["Next.js", "Node.js", "AWS", "REST APIs"],
      github: "",
      live: "",
      highlights: ["Secure REST APIs for SDK integration", "Automated testing", "Monitoring"],
    },
    {
      title: "REST APIs with FastAPI",
      subtitle: "Python backend services",
      description:
        "Multiple Python FastAPI REST APIs with request validation, error handling and database integration.",
      stack: ["Python", "FastAPI", "SQL"],
      github: "",
      live: "",
      status: "Personal project",
      highlights: ["Request validation", "Error handling", "Database integration"],
    },
    {
      title: "Hospital Management System",
      subtitle: "Patient records app",
      description:
        "A Python-based hospital management system with authentication and full CRUD (create, read, update, delete) for patient records.",
      stack: ["Python", "MySQL", "JavaScript"],
      github: "",
      live: "",
      status: "Personal project",
      highlights: ["User authentication", "Full CRUD for patient records", "MySQL database"],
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
      title: "Backend & REST APIs",
      Icon: Plug,
      detail: "Secure, well-structured REST APIs and clean integration into the frontend.",
      points: [
        "Python FastAPI, Django and Node.js / Express APIs",
        "Request validation, error handling and JWT authentication",
        "MySQL and PostgreSQL database design and query optimization",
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
