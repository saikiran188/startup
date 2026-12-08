export interface IndustryItem {
  id: string;
  name: string;
  description: string;
  icon: string;
  solutions: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: 'education',
    name: 'Education & EdTech',
    description: 'Empowering universities, colleges, e-learning platforms, and students with learning portals, final-year technical projects, and enrollment marketing.',
    icon: 'GraduationCap',
    solutions: ['LMS Portals', 'Student Portals', 'Academic Project Implementation', 'Admissions Lead Gen']
  },
  {
    id: 'healthcare',
    name: 'Healthcare & Wellness',
    description: 'Compliant digital platforms, clinic booking applications, telemedicine portals, and local SEO for medical practices.',
    icon: 'HeartPulse',
    solutions: ['Doctor Appointment Systems', 'Patient Portals', 'Local Clinic SEO', 'Medical Equipment Branding']
  },
  {
    id: 'real-estate',
    name: 'Real Estate & Construction',
    description: 'High-converting property showcase websites, virtual walkthrough video production, and targeted buyer lead generation.',
    icon: 'Building2',
    solutions: ['Property Showcase Websites', 'CRM Lead Automation', 'Project Video Shoots', 'Geo-Targeted Google Ads']
  },
  {
    id: 'ecommerce',
    name: 'E-commerce & D2C Brands',
    description: 'Blazing-fast online storefronts, inventory management systems, social media video reels, and high-ROAS marketing campaigns.',
    icon: 'ShoppingBag',
    solutions: ['Custom Next.js & Shopify Stores', 'Performance Meta Ads', 'Product Photography', 'Cart Abandonment Funnels']
  },
  {
    id: 'retail',
    name: 'Retail & Multi-Location Stores',
    description: 'Local business SEO, point-of-sale integrations, Google Maps dominance, and promotional video content.',
    icon: 'Store',
    solutions: ['Google Business Profile SEO', 'Store Locator Apps', 'Promotional Ad Videos', 'Loyalty Program Integration']
  },
  {
    id: 'manufacturing',
    name: 'Manufacturing & Industrial',
    description: 'Corporate B2B portals, distributor catalogs, factory video tours, and international export inquiry funnels.',
    icon: 'Factory',
    solutions: ['B2B Product Catalogs', 'Industrial Factory Shoots', 'Export Lead Generation', 'Custom Inventory Software']
  },
  {
    id: 'it-software',
    name: 'IT & Software Companies',
    description: 'Modern developer-centric websites, custom SaaS architecture, dedicated developer outsourcing, and API integrations.',
    icon: 'Code2',
    solutions: ['SaaS Product Engineering', 'Dedicated Developer Retainers', 'Technical Documentation', 'Cloud DevOps Setup']
  },
  {
    id: 'startups',
    name: 'Startups & Entrepreneurs',
    description: 'Rapid MVP development, investor pitch decks, agile prototyping, full brand identity, and go-to-market marketing strategies.',
    icon: 'Rocket',
    solutions: ['Rapid MVP Development', 'Investor Demo Prototypes', 'Brand Identity Packages', 'Launch Growth Funnels']
  },
  {
    id: 'professional-services',
    name: 'Professional & Corporate Services',
    description: 'Executive websites, corporate video profiles, thought-leadership content, and qualified consultation booking funnels.',
    icon: 'Briefcase',
    solutions: ['Corporate Web Portals', 'Consultation Booking Funnels', 'Brand Profile Videos', 'B2B LinkedIn Marketing']
  }
];
