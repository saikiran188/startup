export interface ProcessStep {
  number: string;
  title: string;
  summary: string;
  details: string[];
  duration: string;
  deliverable: string;
}

export const processSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Consultation',
    summary: 'We begin by understanding your business vision, market landscape, target audience, and primary commercial goals.',
    details: [
      'In-depth stakeholder consultation call',
      'Target customer and competitor analysis',
      'Scope definition and feature prioritization',
      'Technical feasibility assessment'
    ],
    duration: '1 - 3 Days',
    deliverable: 'Project Discovery Document & Action Plan'
  },
  {
    number: '02',
    title: 'Requirement Analysis',
    summary: 'Deep-dive architectural breakdown, user journeys, data flow specifications, and detailed technological roadmapping.',
    details: [
      'User persona definition and edge cases',
      'System architecture and database planning',
      'Third-party integration mapping (APIs, CRM, Payments)',
      'Security and compliance requirement auditing'
    ],
    duration: '2 - 4 Days',
    deliverable: 'Software Requirement Specification (SRS) & Scope of Work'
  },
  {
    number: '03',
    title: 'Strategy & Planning',
    summary: 'Developing the strategic blueprint, project milestones, UI wireframes, and technology stack selection.',
    details: [
      'Sprint milestone scheduling and deadlines',
      'Information architecture & low-fidelity wireframing',
      'Tech stack finalization (Frontend, Backend, Database)',
      'Resource and dedicated developer allocation'
    ],
    duration: '3 - 5 Days',
    deliverable: 'Milestone Roadmap & Wireframe Prototype'
  },
  {
    number: '04',
    title: 'Design & Development',
    summary: 'Transforming ideas into high-fidelity UI designs and engineering robust, clean, scalable code with continuous progress updates.',
    details: [
      'Figma design system with interactive prototypes',
      'Modular frontend engineering with responsive design',
      'Secure backend API & database implementation',
      'Weekly staging demo builds for client review'
    ],
    duration: '2 - 8 Weeks',
    deliverable: 'Staging Environment & Tested Source Code'
  },
  {
    number: '05',
    title: 'Testing & Quality Assurance',
    summary: 'Rigorous multi-layer testing covering functional requirements, security, cross-device responsiveness, and performance.',
    details: [
      'Cross-browser and responsive device testing',
      'Core Web Vitals & speed optimization audits',
      'Security vulnerability and penetration checks',
      'User acceptance testing (UAT) with stakeholder sign-off'
    ],
    duration: '3 - 7 Days',
    deliverable: 'QA Audit Report & Performance Certification'
  },
  {
    number: '06',
    title: 'Deployment & Delivery',
    summary: 'Seamless production launch with domain mapping, SSL installation, CDN configuration, and zero-downtime release.',
    details: [
      'Production server & cloud configuration (Vercel, AWS)',
      'DNS records, SSL certificates & CDN activation',
      'Production database migration & automated backups',
      'Complete code repository and credential handover'
    ],
    duration: '1 - 2 Days',
    deliverable: 'Live Production URL & Handover Dossier'
  },
  {
    number: '07',
    title: 'Maintenance & Support',
    summary: 'Ongoing proactive care, regular updates, bug fixes, performance monitoring, and iterative feature enhancements.',
    details: [
      'Proactive uptime and error monitoring',
      'Regular security updates & dependency patches',
      'Dedicated support channel for fast troubleshooting',
      'Periodic strategy reviews for digital growth'
    ],
    duration: 'Ongoing Retainer',
    deliverable: 'Monthly Health Check & SLA Guarantee'
  }
];
