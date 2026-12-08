// Sample placeholders clearly identified as sample demonstrations
// (Strictly adheres to: "Use clearly identified sample placeholders until genuine client testimonials are available. Do not present fictional reviews as real customer feedback.")

export interface TestimonialItem {
  id: string;
  clientRolePlaceholder: string;
  clientIndustry: string;
  projectCategory: string;
  quote: string;
  isPlaceholderSample: boolean;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'test-1',
    clientRolePlaceholder: 'Founder & CEO (Sample Review Demonstration)',
    clientIndustry: 'Retail & E-commerce',
    projectCategory: 'Next.js E-Commerce Store & Performance Marketing',
    quote: 'Working with this agency gave our brand a modern digital storefront and an organized growth pipeline. The speed of the website and clarity in communication made the entire project seamless.',
    isPlaceholderSample: true
  },
  {
    id: 'test-2',
    clientRolePlaceholder: 'Managing Director (Sample Review Demonstration)',
    clientIndustry: 'Logistics & Supply Chain',
    projectCategory: 'Custom Cloud Workflow Software & Python API',
    quote: 'The team transformed our messy manual operations into an automated web application. Their technical capability in database design and reliable API integration was exemplary.',
    isPlaceholderSample: true
  },
  {
    id: 'test-3',
    clientRolePlaceholder: 'Head of Marketing (Sample Review Demonstration)',
    clientIndustry: 'Healthcare & Diagnostics',
    projectCategory: 'Corporate Portal Redesign & Local SEO Strategy',
    quote: 'From discovery to deployment, every sprint milestone was delivered on schedule. Our organic inquiries increased consistently within months of launching the new portal.',
    isPlaceholderSample: true
  },
  {
    id: 'test-4',
    clientRolePlaceholder: 'Engineering Lead (Sample Review Demonstration)',
    clientIndustry: 'EdTech & Education',
    projectCategory: 'Academic Prototype & Cloud Deployment Support',
    quote: 'Outstanding technical documentation and code quality. Their ongoing support and ability to troubleshoot complex issues saved our team critical development cycles.',
    isPlaceholderSample: true
  }
];
