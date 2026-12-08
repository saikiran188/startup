export interface PricingModel {
  id: string;
  title: string;
  tagline: string;
  badge?: string;
  bestFor: string;
  features: string[];
  engagementType: string;
  ctaText: string;
  ctaLink: string;
}

export const pricingModels: PricingModel[] = [
  {
    id: 'fixed-scope',
    title: 'Fixed-Price Project',
    tagline: 'Ideal for clearly defined project requirements with fixed milestones and delivery dates.',
    badge: 'Most Popular for New Sites',
    bestFor: 'Business websites, landing pages, corporate portals, and defined MVPs',
    features: [
      'Comprehensive Requirement Specification (SRS)',
      'Guaranteed milestone timeline and fixed budget',
      'Milestone-based payment releases (e.g. 30/40/30)',
      'Complete source code and asset handover',
      '30-day post-launch warranty & bug-fix support',
      'Dedicated project manager and weekly demos'
    ],
    engagementType: 'Milestone / Deliverable Based',
    ctaText: 'Request a Fixed Quote',
    ctaLink: '/request-quote'
  },
  {
    id: 'dedicated-developer',
    title: 'Dedicated Developer / Team',
    tagline: 'Hire skilled full-stack developers, UI designers, or AI engineers dedicated to your product.',
    badge: 'Best for Scaling Teams',
    bestFor: 'Growing tech startups, ongoing SaaS builds, and companies scaling engineering capacity',
    features: [
      'Full-time (160 hrs/month) or Part-time (80 hrs/month)',
      'Direct communication via Slack, Teams, and daily standups',
      'Seamless integration with your GitHub / GitLab repository',
      'Flexible technology stack matching your exact stack',
      'Zero recruitment overhead or long-term lock-ins',
      'Bi-weekly progress sprints and code reviews'
    ],
    engagementType: 'Monthly Retainer',
    ctaText: 'Hire Dedicated Talent',
    ctaLink: '/consultation'
  },
  {
    id: 'hourly-retainer',
    title: 'Hourly & Maintenance Retainer',
    tagline: 'On-demand technical assistance for ongoing maintenance, bug fixes, and continuous marketing.',
    badge: 'Flexible & On-Demand',
    bestFor: 'Existing project support, server configuration, SEO retainers, and ad campaigns',
    features: [
      'Pre-allocated monthly hours bank with rollover flexibility',
      'Guaranteed SLA emergency response times',
      'Proactive server monitoring and security scans',
      'Ad campaign management & monthly CRO audits',
      'Detailed monthly timesheet and activity reports',
      'Priority task queueing'
    ],
    engagementType: 'Flexible Hours Retainer',
    ctaText: 'Explore Support Plans',
    ctaLink: '/contact'
  },
  {
    id: 'academic-startup-mvp',
    title: 'Academic & Rapid Prototype Tier',
    tagline: 'Cost-effective development packages for students, researchers, and early-stage idea validation.',
    badge: 'Budget-Conscious Fast Sprint',
    bestFor: 'Final-year college projects, thesis prototypes, pitch-deck MVPs, and hobby apps',
    features: [
      'Fast-track turnaround (3 to 7 days available)',
      'Complete IEEE standard documentation & PPT included',
      '1-on-1 code explanation and walkthrough session',
      'Live cloud deployment URL for demos & presentations',
      'Modular code with clear comments for easy viva explanation',
      'Pre-configured database and environment setup'
    ],
    engagementType: 'Sprint Package',
    ctaText: 'Get Project Support',
    ctaLink: '/request-quote?service=freelancing-academic-projects'
  }
];
