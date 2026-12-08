export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'general' | 'services' | 'pricing' | 'process';
}

export const faqsData: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What services does your company provide?',
    answer: 'We provide six core categories of digital and technology solutions: 1) Digital Marketing & SEO, 2) Website & Web App Development, 3) IT & Custom Software Engineering (including AI integration), 4) Freelancing & Academic Project Development, 5) IT Project Support & Maintenance, and 6) Video Production & Creative Brand Media.',
    category: 'general'
  },
  {
    id: 'faq-2',
    question: 'How can I start a project?',
    answer: 'Starting is straightforward: submit your details via our Request a Quote form or book a Free Consultation. We will review your requirements, schedule an introductory discovery call within 24 hours, and deliver a detailed scope of work with transparent milestone pricing.',
    category: 'process'
  },
  {
    id: 'faq-3',
    question: 'Do you work with international clients?',
    answer: 'Yes! We collaborate with clients across India, North America, the UK, Europe, Australia, and the Middle East. We offer flexible communication over Zoom, Google Meet, Slack, and WhatsApp, aligning with your preferred time zone.',
    category: 'general'
  },
  {
    id: 'faq-4',
    question: 'How much does website development cost?',
    answer: 'Website costs depend on complexity, features, design customization, and integrations. A fast-launch landing page or business website typically starts from affordable fixed packages, while custom web applications and e-commerce platforms are priced transparently based on milestones. Contact us for a free customized estimate.',
    category: 'pricing'
  },
  {
    id: 'faq-5',
    question: 'Do you provide ongoing website maintenance?',
    answer: 'Yes. We offer comprehensive monthly maintenance and retainer packages covering 24/7 uptime monitoring, critical security patches, regular backups, speed tuning, and dedicated developer hours for new features.',
    category: 'services'
  },
  {
    id: 'faq-6',
    question: 'Can you work on existing projects?',
    answer: 'Yes. Our team can take over, audit, optimize, and enhance existing applications. Whether you need urgent bug troubleshooting, database optimization, cloud migration, or feature expansion, we can seamlessly step in.',
    category: 'services'
  },
  {
    id: 'faq-7',
    question: 'Do you provide freelance development services?',
    answer: 'Yes. We offer flexible freelance development support for short-term sprints, prototype MVPs, final-year engineering projects, academic implementations, and dedicated technical consulting with full source code handover.',
    category: 'services'
  },
  {
    id: 'faq-8',
    question: 'How long does a project take?',
    answer: 'Project timelines vary by scope: a standard business website or landing page typically takes 1 to 2 weeks, while custom SaaS platforms or web applications range from 4 to 10 weeks with weekly staging demo milestones.',
    category: 'process'
  },
  {
    id: 'faq-9',
    question: 'Do you provide digital marketing packages?',
    answer: 'Yes. We offer strategic digital marketing packages combining technical SEO, Google Ads, Meta Ads management, social media growth, and content creation customized to your business stage and budget.',
    category: 'pricing'
  },
  {
    id: 'faq-10',
    question: 'Can I book a free consultation?',
    answer: 'Yes, absolutely. We offer a no-obligation 30-minute discovery consultation to discuss your business idea, project requirements, technological feasibility, and growth roadmap.',
    category: 'general'
  }
];
