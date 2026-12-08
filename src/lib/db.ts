import fs from 'fs';
import path from 'path';
import { EnquirySubmission, ConsultationSubmission } from './types';

const DATA_DIR = path.join(process.cwd(), 'data');
const ENQUIRIES_FILE = path.join(DATA_DIR, 'enquiries.json');
const CONSULTATIONS_FILE = path.join(DATA_DIR, 'consultations.json');

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON<T>(filePath: string, defaultValue: T): T {
  ensureDataDir();
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify(defaultValue, null, 2), 'utf-8');
    return defaultValue;
  }
  try {
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content);
  } catch (err) {
    console.error(`Error reading ${filePath}:`, err);
    return defaultValue;
  }
}

function writeJSON<T>(filePath: string, data: T) {
  ensureDataDir();
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

// Initial sample seed for the dashboard
const initialEnquiries: EnquirySubmission[] = [
  {
    id: 'enq-sample-1',
    referenceId: 'ENQ-2026-8421',
    fullName: 'David Sterling',
    companyName: 'AeroSphere Logistics',
    email: 'david@aerosphere-demo.com',
    phone: '+1 (415) 890-3321',
    country: 'United States',
    serviceRequired: 'IT & Software Development',
    projectBudget: '$10,000 - $25,000',
    expectedTimeline: '2 - 3 Months',
    projectDescription: 'We require a custom cloud dispatch portal with Python FastAPI backend and real-time tracking for regional truck fleets.',
    attachmentLink: '',
    status: 'Proposal Sent',
    priority: 'High',
    internalNotes: 'Discovery call completed. Scope document sent on Nov 24. Awaiting budget sign-off.',
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString()
  },
  {
    id: 'enq-sample-2',
    referenceId: 'ENQ-2026-9132',
    fullName: 'Ananya Sharma',
    companyName: 'Zenith Health Clinics',
    email: 'ananya.sharma@zenith-sample.in',
    phone: '+91 98234 11200',
    country: 'India',
    serviceRequired: 'Website Development',
    projectBudget: '$2,500 - $5,000',
    expectedTimeline: '1 Month',
    projectDescription: 'Redesign our multi-specialty clinic website with patient appointment booking and local SEO for 4 branches in Hyderabad.',
    attachmentLink: '',
    status: 'In Progress',
    priority: 'High',
    internalNotes: 'Design sprint 1 approved. Next.js storefront currently in development.',
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString()
  },
  {
    id: 'enq-sample-3',
    referenceId: 'ENQ-2026-9504',
    fullName: 'Marcus Vance',
    companyName: 'Vance Capital Tech',
    email: 'mvance@vancecap-demo.co.uk',
    phone: '+44 20 7946 0912',
    country: 'United Kingdom',
    serviceRequired: 'Digital Marketing Services',
    projectBudget: '$5,000 - $10,000',
    expectedTimeline: 'Ongoing Retainer',
    projectDescription: 'Looking for a dedicated agency to manage Google search ads and technical SEO audit for our fintech advisory services.',
    attachmentLink: '',
    status: 'New',
    priority: 'Medium',
    internalNotes: 'New inbound enquiry from website.',
    createdAt: new Date(Date.now() - 3600000 * 5).toISOString()
  }
];

const initialConsultations: ConsultationSubmission[] = [
  {
    id: 'cns-sample-1',
    referenceId: 'CNS-2026-1042',
    fullName: 'Priya Nair',
    email: 'priya.nair@sample-edtech.org',
    phone: '+91 97654 32189',
    companyName: 'EdVenture Academy',
    preferredDate: '2026-12-05',
    preferredTime: '11:00 AM IST',
    serviceInterested: 'Freelancing & Project Development',
    discussionTopic: 'Technical architecture for student major capstone project and cloud API hosting setup.',
    status: 'Confirmed',
    meetingLink: 'https://meet.google.com/sample-meet-link',
    createdAt: new Date(Date.now() - 3600000 * 12).toISOString()
  }
];

export const db = {
  getEnquiries: (): EnquirySubmission[] => {
    return readJSON<EnquirySubmission[]>(ENQUIRIES_FILE, initialEnquiries);
  },

  createEnquiry: (data: Omit<EnquirySubmission, 'id' | 'referenceId' | 'status' | 'createdAt' | 'priority'>): EnquirySubmission => {
    const list = db.getEnquiries();
    
    // Check duplicate within 5 mins for spam prevention
    const fiveMinsAgo = Date.now() - 5 * 60 * 1000;
    const existing = list.find(
      (e) => e.email.toLowerCase() === data.email.toLowerCase() && new Date(e.createdAt).getTime() > fiveMinsAgo
    );
    if (existing) {
      return existing; // Prevent duplicate
    }

    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newEnquiry: EnquirySubmission = {
      ...data,
      id: 'enq-' + Date.now(),
      referenceId: `ENQ-2026-${randomSuffix}`,
      status: 'New',
      priority: data.projectBudget.includes('10,000') || data.projectBudget.includes('25,000') ? 'High' : 'Medium',
      createdAt: new Date().toISOString()
    };

    list.unshift(newEnquiry);
    writeJSON(ENQUIRIES_FILE, list);
    
    // Simulate notification logging
    console.log(`[LEAD NOTIFICATION] New Project Enquiry received! Ref: ${newEnquiry.referenceId} from ${newEnquiry.fullName} (${newEnquiry.email}) for ${newEnquiry.serviceRequired}`);

    return newEnquiry;
  },

  updateEnquiryStatus: (id: string, status: EnquirySubmission['status'], internalNotes?: string): EnquirySubmission | null => {
    const list = db.getEnquiries();
    const item = list.find((e) => e.id === id);
    if (!item) return null;

    item.status = status;
    if (internalNotes !== undefined) {
      item.internalNotes = internalNotes;
    }
    writeJSON(ENQUIRIES_FILE, list);
    return item;
  },

  getConsultations: (): ConsultationSubmission[] => {
    return readJSON<ConsultationSubmission[]>(CONSULTATIONS_FILE, initialConsultations);
  },

  createConsultation: (data: Omit<ConsultationSubmission, 'id' | 'referenceId' | 'status' | 'createdAt'>): ConsultationSubmission => {
    const list = db.getConsultations();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newConsultation: ConsultationSubmission = {
      ...data,
      id: 'cns-' + Date.now(),
      referenceId: `CNS-2026-${randomSuffix}`,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    list.unshift(newConsultation);
    writeJSON(CONSULTATIONS_FILE, list);
    console.log(`[CONSULTATION NOTIFICATION] Booked call: Ref ${newConsultation.referenceId} with ${newConsultation.fullName} on ${newConsultation.preferredDate} at ${newConsultation.preferredTime}`);
    return newConsultation;
  },

  updateConsultationStatus: (id: string, status: ConsultationSubmission['status'], meetingLink?: string): ConsultationSubmission | null => {
    const list = db.getConsultations();
    const item = list.find((c) => c.id === id);
    if (!item) return null;

    item.status = status;
    if (meetingLink !== undefined) {
      item.meetingLink = meetingLink;
    }
    writeJSON(CONSULTATIONS_FILE, list);
    return item;
  },

  getAnalytics: () => {
    const enquiries = db.getEnquiries();
    const consultations = db.getConsultations();

    const totalLeads = enquiries.length;
    const newLeads = enquiries.filter((e) => e.status === 'New').length;
    const inDiscussion = enquiries.filter((e) => e.status === 'Discussion' || e.status === 'Proposal Sent').length;
    const converted = enquiries.filter((e) => e.status === 'In Progress' || e.status === 'Completed').length;
    const conversionRate = totalLeads > 0 ? Math.round((converted / totalLeads) * 100) : 0;

    const byService: Record<string, number> = {};
    enquiries.forEach((e) => {
      byService[e.serviceRequired] = (byService[e.serviceRequired] || 0) + 1;
    });

    return {
      totalLeads,
      newLeads,
      inDiscussion,
      converted,
      conversionRate,
      byService,
      totalConsultations: consultations.length,
      pendingConsultations: consultations.filter((c) => c.status === 'Pending').length
    };
  }
};
