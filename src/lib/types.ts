export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  category: 'marketing' | 'web' | 'software' | 'freelance' | 'support' | 'creative';
  icon: string;
  tagline: string;
  keyOfferings: string[];
  deliverables: string[];
  technologies: string[];
  targetAudience: string[];
  faqs: { question: string; answer: string }[];
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  category: 'web' | 'marketing' | 'software' | 'ai' | 'creative';
  categoryLabel: string;
  clientIndustry: string;
  overview: string;
  challenge: string;
  solution: string;
  technologies: string[];
  features: string[];
  deliverables: string[];
  image: string;
  status: 'Completed' | 'In Progress';
}

export interface EnquirySubmission {
  id: string;
  referenceId: string;
  fullName: string;
  companyName?: string;
  email: string;
  phone: string;
  country: string;
  serviceRequired: string;
  projectBudget: string;
  expectedTimeline: string;
  projectDescription: string;
  attachmentLink?: string;
  status: 'New' | 'Contacted' | 'Discussion' | 'Proposal Sent' | 'In Progress' | 'Completed' | 'Rejected';
  priority: 'High' | 'Medium' | 'Low';
  internalNotes?: string;
  createdAt: string;
  ipAddress?: string;
}

export interface ConsultationSubmission {
  id: string;
  referenceId: string;
  fullName: string;
  email: string;
  phone?: string;
  companyName?: string;
  preferredDate: string;
  preferredTime: string;
  serviceInterested: string;
  discussionTopic: string;
  status: 'Pending' | 'Confirmed' | 'Completed' | 'Rescheduled' | 'Cancelled';
  meetingLink?: string;
  createdAt: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  authorRole: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
}
