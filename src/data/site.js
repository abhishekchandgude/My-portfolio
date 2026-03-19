import {
  Briefcase,
  Cloud,
  Code2,
  Database,
  Github,
  Globe,
  Linkedin,
  Mail,
  Shield,
  Terminal,
} from 'lucide-react'

export const site = {
  name: 'Abhishek Chandgude',
  role: 'Frontend Developer / Full Stack Developer',
  tagline: 'Modern UI. Fast apps. Clean code.',
  location: 'Thane, India',
  email: 'abhichandgude75@gmail.com',
  phone: '+91 84594 24130',
  resumeUrl: '/resume.pdf', // put your PDF at /public/resume.pdf
  socials: [
    {
      label: 'Email',
      href: 'mailto:abhichandgude75@gmail.com',
      Icon: Mail,
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/abhishek-chandgude-3b6a38297/',
      Icon: Linkedin,
    },
    {
      label: 'GitHub',
      href: 'https://github.com/your-github', // TODO: replace
      Icon: Github,
    },
    {
      label: 'Naukri',
      href: 'https://www.naukri.com/mnjuser/profile?id=&altresid',
      Icon: Globe,
    },
  ],
  summary:
    'Frontend Developer with strong expertise in React.js, JavaScript, and RESTful APIs. Skilled in building responsive and high-performance web applications. Experience in secure coding practices, authentication, and API integration. Passionate about building scalable and clean UI applications.',
  objective:
    'To join a product-focused team where I can build high-quality interfaces, integrate APIs securely, and continuously improve performance, accessibility, and user experience.',

  skills: {
    groups: [
      {
        title: 'Frontend',
        Icon: Code2,
        items: [
          'HTML',
          'CSS',
          'JavaScript',
          'React.js',
          'Next.js',
          'Tailwind CSS',
          'Bootstrap',
        ],
      },
      {
        title: 'Backend',
        Icon: Briefcase,
        items: ['Node.js', 'Java', 'Spring Boot', 'REST APIs'],
      },
      {
        title: 'Database',
        Icon: Database,
        items: ['MySQL'],
      },
      {
        title: 'Cloud & Tools',
        Icon: Cloud,
        items: ['GitHub', 'AWS Lambda'],
      },
      {
        title: 'Security & Systems',
        Icon: Shield,
        items: [
          'Secure Coding',
          'Auth (Basics)',
          'API Security (Basics)',
          'Basic Linux Commands',
          'Networking (TCP/IP, DNS, HTTP/HTTPS)',
        ],
      },
      {
        title: 'Workflow',
        Icon: Terminal,
        items: ['Reusable components', 'Responsive UI', 'Performance mindset'],
      },
    ],
  },

  experience: [
    {
      title: 'Software Developer',
      company: 'AINXT Technoprovision',
      period: 'Jul 2025 — Present',
      bullets: [
        'Developed responsive and high-performance web interfaces.',
        'Worked on cloud-based deployment workflows.',
        'Built customer and admin dashboards with clean UI patterns.',
      ],
    },
    {
      title: 'Software Developer Intern',
      company: 'AINXT Technoprovision',
      period: '92 Days',
      bullets: [
        'Contributed to feature delivery and bug fixing on web products.',
        'Worked closely with senior developers and followed best practices.',
      ],
    },
  ],

  projects: [
    {
      title: 'Enterprise Customer & Admin Dashboard Ecosystem',
      description:
        'A multi-module system for customers and admins featuring profile management, admin configuration, and dashboard UI.',
      stack: ['Next.js', 'Tailwind CSS', 'REST APIs'],
      github: 'https://github.com/your-github/project', // placeholder
      live: 'https://demo.example.com', // placeholder
      highlights: [
        'Role-based dashboards for customers and admins',
        'Clean, responsive UI with scalable components',
        'API-driven data flows with secure practices',
      ],
    },
  ],

  whatICanDo: [
    { title: 'Build responsive UI', detail: 'Mobile-first layouts that look great on any device.' },
    { title: 'API integration', detail: 'Integrate REST APIs cleanly with good error handling.' },
    { title: 'Convert design to code', detail: 'Pixel-aware UI implementation from Figma to React.' },
    { title: 'Performance optimization', detail: 'Reduce re-renders, optimize loading, improve UX.' },
  ],

  github: {
    username: 'your-github', // TODO: replace
  },
}

