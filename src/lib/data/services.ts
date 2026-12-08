import { ServiceItem } from '../types';

export const servicesData: ServiceItem[] = [
  {
    id: 'digital-marketing',
    slug: 'digital-marketing-services',
    title: 'Digital Marketing & Growth',
    tagline: 'Data-driven marketing campaigns that generate high-intent leads and accelerate revenue.',
    shortDescription: 'Comprehensive SEO, performance advertising, social media growth, and content marketing designed to scale customer acquisition.',
    longDescription: 'In today’s competitive digital landscape, visibility alone is not enough. Our digital marketing solutions combine deep search engine optimization, hyper-targeted pay-per-click advertising on Google and Meta, precision content marketing, and brand storytelling. We build high-converting growth funnels tailored to startups, local businesses, real estate, and enterprise brands.',
    category: 'marketing',
    icon: 'TrendingUp',
    keyOfferings: [
      'Search Engine Optimization (SEO)',
      'Local SEO & Google Business Profile Optimization',
      'Technical SEO & Core Web Vitals Auditing',
      'On-page & Off-page Link Acquisition',
      'Social Media Marketing (SMM)',
      'Google Ads & Meta (Facebook / Instagram) Ads',
      'Digital Brand Strategy & Identity Promotion',
      'Content Marketing & Thought Leadership',
      'Lead Generation & Conversion Funnel Optimization',
      'Website Traffic Analytics & CRO'
    ],
    deliverables: [
      'Full Competitor & Keyword Intelligence Report',
      'Monthly High-Quality Backlink Building',
      'Ad Creative, Copywriting & A/B Testing Matrix',
      'Bi-Weekly Performance & ROI Dashboards',
      'Conversion Rate Optimization Roadmap'
    ],
    technologies: ['Google Ads', 'Meta Business Suite', 'Ahrefs', 'SEMrush', 'Google Analytics 4', 'Looker Studio', 'Hotjar'],
    targetAudience: ['Startups needing initial traction', 'E-commerce stores aiming for ROAS', 'Local businesses wanting community dominance', 'Enterprises expanding digital reach'],
    faqs: [
      {
        question: 'How quickly can we see results from SEO?',
        answer: 'Organic SEO typically yields noticeable growth in rankings and targeted organic traffic within 3 to 6 months, whereas paid advertising (Google & Meta Ads) can drive targeted leads within 48 to 72 hours of campaign launch.'
      },
      {
        question: 'Do you manage both search and social ads?',
        answer: 'Yes. We run full-funnel ad campaigns spanning Google Search, Display, YouTube, and Meta (Instagram & Facebook) with custom retargeting pixels and conversion tracking.'
      }
    ]
  },
  {
    id: 'website-development',
    slug: 'website-development',
    title: 'Website & Web App Development',
    tagline: 'High-performance, beautifully designed, and conversion-engineered web platforms.',
    shortDescription: 'Custom business websites, corporate portals, e-commerce stores, and headless web applications built with Next.js, React, and WordPress.',
    longDescription: 'Your website is the central hub of your digital empire. We build responsive, blazing-fast, and visually captivating websites that command credibility. Whether you need an agile Next.js web application, a dynamic corporate portal, an e-commerce platform, or a modern WordPress setup, we guarantee exceptional user experience and top-tier Core Web Vitals scores.',
    category: 'web',
    icon: 'Globe',
    keyOfferings: [
      'Business Website Development',
      'Corporate & Enterprise Web Portals',
      'E-commerce Website Development (Shopify / Custom)',
      'Portfolio & Creative Studio Websites',
      'High-Converting Landing Page Development',
      'WordPress & Headless CMS Development',
      'React.js Single Page Applications',
      'Next.js 14/15 App Router Solutions',
      'Complete Website Redesign & Modernization',
      'Continuous Website Maintenance & 24/7 Security'
    ],
    deliverables: [
      'Pixel-perfect Responsive Layouts (Mobile, Tablet, Desktop)',
      'Lightning-fast Page Speed (<1s Load Times)',
      'Integrated Contact & Lead Generation Funnels',
      'Search Engine Friendly Meta Architecture',
      'CMS Training & Source Code Handover'
    ],
    technologies: ['Next.js', 'React.js', 'TypeScript', 'Tailwind CSS', 'WordPress', 'Node.js', 'Vercel', 'AWS'],
    targetAudience: ['Growing companies needing a brand upgrade', 'New startups launching their primary web presence', 'E-commerce businesses scaling sales', 'Professional service providers'],
    faqs: [
      {
        question: 'Will my website be mobile-friendly and fast?',
        answer: 'Every website we build is 100% mobile-responsive, tested across all devices and screen sizes, and optimized to achieve 90+ scores on Google PageSpeed Insights.'
      },
      {
        question: 'Can our team update content without coding?',
        answer: 'Yes! We configure intuitive content management workflows (WordPress, Sanity, or custom admin panels) so your team can easily update text, images, blogs, and services.'
      }
    ]
  },
  {
    id: 'it-software-development',
    slug: 'it-software-development',
    title: 'Custom Software & AI Solutions',
    tagline: 'Scalable cloud architectures, custom SaaS products, and intelligent AI-powered business tools.',
    shortDescription: 'End-to-end software engineering from concept to cloud deployment, featuring Python backend systems, microservices, and AI integrations.',
    longDescription: 'Transform complex business challenges into seamless digital workflows. We architect and build enterprise-grade web applications, custom SaaS products, mobile apps, and AI-enabled software. From clean database engineering to RESTful APIs and machine learning model integrations, we engineer software that scales with your growth.',
    category: 'software',
    icon: 'Cpu',
    keyOfferings: [
      'Custom Software Development & Architecture',
      'Web Application & SaaS Product Engineering',
      'Cross-Platform Mobile Application Development',
      'Python Backend Systems & Automation Scripts',
      'AI-Powered Application & LLM Integration',
      'REST & GraphQL API Development & Integration',
      'Database Design, Modeling & Optimization',
      'Cloud Infrastructure & DevOps Deployment (AWS / GCP)',
      'Workflow Automation Solutions',
      'Microservices & Distributed Systems'
    ],
    deliverables: [
      'Modular, Clean, Documented Source Codebase',
      'Interactive Swagger / Postman API Documentation',
      'Automated CI/CD Pipeline & Cloud Deployment',
      'Relational / NoSQL Database Schemas',
      'Security Hardening & Role-based Access Control (RBAC)'
    ],
    technologies: ['Python', 'FastAPI', 'Node.js', 'PostgreSQL', 'Docker', 'OpenAI API', 'React Native', 'AWS', 'Supabase'],
    targetAudience: ['SaaS founders building MVPs', 'Enterprises modernizing legacy systems', 'Companies seeking AI process automation', 'Operations needing custom internal tooling'],
    faqs: [
      {
        question: 'Do you build custom AI tools and LLM integrations?',
        answer: 'Yes! We integrate OpenAI, Claude, and open-source models for semantic search, intelligent chatbots, document parsing, workflow automation, and predictive data analysis.'
      },
      {
        question: 'Who owns the intellectual property and code?',
        answer: 'You retain 100% full ownership of all source code, databases, design assets, and intellectual property upon project completion.'
      }
    ]
  },
  {
    id: 'freelancing-academic-projects',
    slug: 'freelancing-academic-projects',
    title: 'Freelancing & Project Development',
    tagline: 'Fast-turnaround development, prototype MVPs, and academic project mentorship.',
    shortDescription: 'Flexible freelance engineering for bespoke IT projects, rapid prototypes, final-year college projects, and project debugging.',
    longDescription: 'Need an agile development partner for a quick sprint, an MVP prototype to pitch to investors, or comprehensive academic project implementation? We provide specialized freelance development services, complete with technical documentation, architecture diagrams, code walk-throughs, and debugging support for students, researchers, and early-stage entrepreneurs.',
    category: 'freelance',
    icon: 'GraduationCap',
    keyOfferings: [
      'Freelance Full-Stack Website Development',
      'Freelance Backend & Software Development',
      'College & Academic Project Implementation',
      'Final-Year Engineering Projects (B.Tech, M.Tech, MCA)',
      'Mini and Major Computer Science Projects',
      'Custom IT Prototype & MVP Development',
      'Technical Architecture Consulting',
      'Comprehensive Project Documentation & PPTs',
      'Existing Project Improvement & Bug Fixing',
      'Code Review, Testing & Viva / Demo Preparation'
    ],
    deliverables: [
      'Ready-to-run Source Code with Setup Instructions',
      'Project Synopsis, IEEE Standard Documentation & PPT',
      'Step-by-Step Video Walkthrough & Explanation',
      'Complete Database SQL Dump & API Collection',
      'Live Deployment on Vercel / Render / AWS'
    ],
    technologies: ['Python', 'React', 'Node.js', 'Flask / Django', 'Machine Learning', 'MySQL', 'MongoDB', 'IoT Simulation'],
    targetAudience: ['Final-year college students', 'Early-stage founders validating MVPs', 'Researchers needing technical execution', 'Teams needing quick freelance assistance'],
    faqs: [
      {
        question: 'Do you provide full documentation and presentation slides?',
        answer: 'Yes. Our academic and prototype packages include complete IEEE-formatted reports, software requirement specifications (SRS), ER diagrams, data flow diagrams (DFD), and presentation slides.'
      },
      {
        question: 'Can you help explain the code and logic for our presentation?',
        answer: 'Absolutely. We offer live 1-on-1 code walkthrough sessions to ensure you thoroughly understand the system architecture and implementation.'
      }
    ]
  },
  {
    id: 'it-support-maintenance',
    slug: 'it-support-maintenance',
    title: 'IT Project Support & Maintenance',
    tagline: 'Reliable ongoing maintenance, emergency bug troubleshooting, and server management.',
    shortDescription: 'Dedicated developers, performance optimization, server configuration, and 24/7 technical support for existing systems.',
    longDescription: 'Software requires proactive care to remain secure, performant, and operational. We step in to maintain legacy applications, resolve critical production bugs, tune slow database queries, optimize cloud hosting costs, and provide dedicated full-stack developers on flexible monthly retainers.',
    category: 'support',
    icon: 'Wrench',
    keyOfferings: [
      'Existing Project Auditing & Maintenance',
      'Critical Bug Fixing & Troubleshooting',
      'Code Optimization & Performance Tuning',
      'Cloud Deployment & CI/CD Pipeline Setup',
      'Server Configuration & SSL Setup (Ubuntu, Nginx, Apache)',
      'Database Backup, Migration & Management',
      'Technical Documentation & API Integration',
      'Third-Party Payment & SMS Gateway Integration',
      'Ongoing Retainer Development Support',
      'Dedicated Remote Developer Allocation'
    ],
    deliverables: [
      'Guaranteed SLA Response Times',
      'Scheduled Weekly Code Backups & Security Scans',
      'Performance Audit Reports & Query Optimization',
      'Seamless Server Migration with Zero Downtime',
      'Direct Slack / WhatsApp Support Channel'
    ],
    technologies: ['Linux / Ubuntu', 'Docker', 'Nginx', 'AWS EC2 / S3', 'PostgreSQL / MySQL', 'GitHub Actions', 'Datadog'],
    targetAudience: ['Businesses with unmaintained web apps', 'Companies facing frequent server crashes', 'Teams needing an on-demand DevOps expert', 'Enterprises requiring dedicated developer retainers'],
    faqs: [
      {
        question: 'Can you fix bugs in a project built by another agency?',
        answer: 'Yes. We specialize in code auditing, reverse engineering existing codebases, resolving inherited bugs, and establishing stable deployment pipelines.'
      },
      {
        question: 'Do you offer monthly maintenance contracts?',
        answer: 'We provide tailored monthly maintenance packages that include monitoring, security updates, bug fixes, and allocated development hours.'
      }
    ]
  },
  {
    id: 'video-production-creative',
    slug: 'video-production-creative',
    title: 'Video Production & Creative Services',
    tagline: 'Cinematic corporate videos, high-impact social reels, and dynamic motion graphics.',
    shortDescription: 'Professional corporate videography, product shoots, viral social media reels, and brand promotional media that captivate audiences.',
    longDescription: 'High-quality visual storytelling is essential to stand out in a crowded market. Our creative production team creates cinematic brand films, corporate overview videos, commercial advertisements, vertical reels for Instagram and YouTube Shorts, and high-impact motion graphics that elevate brand authority.',
    category: 'creative',
    icon: 'Video',
    keyOfferings: [
      'Corporate Profile & Interview Shoots',
      'Brand Promotional & Commercial Videos',
      'Product Photography & Videography',
      'High-Conversion Business Advertisements',
      'Instagram Reels & YouTube Shorts Production',
      'YouTube Channel Content Creation & Editing',
      'Event Coverage & Milestone Documentaries',
      'Post-Production & Advanced Video Editing',
      'Motion Graphics, 2D Animation & Title Sequences',
      'Brand Promotional Asset Kits'
    ],
    deliverables: [
      'Full 4K Ultra HD Master Exports',
      'Social Media Formats (16:9, 9:16, 1:1, 4:5)',
      'Custom Sound Design & Licensed Soundtrack',
      'Color Grading & Subtitle Hardcoding',
      'Fast Turnaround & Revisions Included'
    ],
    technologies: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Cinema 4D', 'Sony FX Series Cameras', 'DJI Gimbals'],
    targetAudience: ['Brands launching new products', 'Companies needing corporate identity films', 'E-commerce stores needing product demos', 'Founders building personal brands'],
    faqs: [
      {
        question: 'Do you handle the entire video process from scripting to editing?',
        answer: 'Yes! We handle the complete pipeline: concept ideation, storyboarding, scriptwriting, voiceovers, shooting, sound engineering, and final post-production.'
      },
      {
        question: 'Can we send raw footage for you to edit into reels?',
        answer: 'Certainly. You can provide raw clips and our post-production team will edit them into fast-paced, high-retention reels with dynamic captions and animations.'
      }
    ]
  }
];
