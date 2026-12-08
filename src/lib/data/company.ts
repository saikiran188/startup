// Company configuration placeholders
// Note: In adherence to the prompt guidelines, placeholders are clearly designated
// and ready for actual business details when provided by the client.

export const companyConfig = {
  companyName: 'DG',
  fullName: 'DG — Digital Growth',
  tagline: 'Your Complete Digital Growth & Technology Partner',
  subTagline: 'Grow Digital • Grow More',
  coreMessage: 'We Turn Ideas Into Digital Solutions.',
  supportEmail: 'digilgrowth2026@gmail.com',
  salesEmail: 'digilgrowth2026@gmail.com',
  phone: '+91 80082 32418',
  whatsappNumber: '+918008232418',
  whatsappDisplay: '+91 80082 32418',
  address: 'Pragati Nagar, Hyderabad, India',
  workingHours: 'Monday – Saturday: 9:00 AM – 7:00 PM IST',
  socialLinks: {
    linkedin: 'https://linkedin.com/company/placeholder',
    twitter: 'https://twitter.com/placeholder',
    instagram: 'https://instagram.com/placeholder',
    github: 'https://github.com/placeholder',
    youtube: 'https://youtube.com/@placeholder'
  }
};

export const whatsappWorkOptions = [
  '01 | DIGITAL MARKETING & SEO',
  '02 | WEBSITE DESIGN & DEVELOPMENT',
  '03 | SOFTWARE, SaaS & AI SOLUTIONS',
  '04 | FREELANCE, MVP & PROJECT DEVELOPMENT',
  '05 | IT SUPPORT & MAINTENANCE',
  '06 | VIDEO & CREATIVE SERVICES'
];

export function getWhatsAppRedirectUrl(selectedWork?: string, introNote?: string): string {
  const cleanNumber = companyConfig.whatsappNumber.replace(/[^0-9]/g, '');
  const lines = [
    '✨ WELCOME TO DG — DIGITAL GROWTH',
    '',
    '🚀 Grow Digital. Grow More.',
    '',
    'Thank you for connecting with DG — Your Partner in Digital Innovation!',
    '',
    'We help businesses, startups, and individuals transform ideas into powerful digital experiences through technology, creativity, and innovation.',
    '',
    '🌐 EXPLORE OUR SERVICES',
    '',
    'Please select the service you are looking for by replying with a number:',
    '',
    '🔹 01 | DIGITAL MARKETING & SEO',
    'Social Media Marketing • SEO • Branding • Online Growth',
    '',
    '🔹 02 | WEBSITE DESIGN & DEVELOPMENT',
    'Business Websites • E-commerce • Custom Web Solutions',
    '',
    '🔹 03 | SOFTWARE, SaaS & AI SOLUTIONS',
    'Custom Software • AI Development • Business Automation • SaaS Products',
    '',
    '🔹 04 | FREELANCE, MVP & PROJECT DEVELOPMENT',
    'Startup MVPs • Freelance Projects • Academic Projects • Technical Solutions',
    '',
    '🔹 05 | IT SUPPORT & MAINTENANCE',
    'Technical Support • Bug Fixes • Software Updates • Maintenance',
    '',
    '🔹 06 | VIDEO & CREATIVE SERVICES',
    'Video Production • Reels • Graphic Design • Promotional Content',
    '',
    '💡 HAVE A UNIQUE IDEA?',
    'No worries! Tell us what you have in mind. Our team will help you find the right solution.',
    '',
    '🤝 Let\'s Build. Let\'s Innovate. Let\'s Grow Together.',
    '',
    '━━━━━━━━━━━━━━━━━━',
    '🌟 DG — DIGITAL GROWTH',
    'Your Vision. Our Technology. Unlimited Possibilities.',
    '━━━━━━━━━━━━━━━━━━',
    introNote ? `\n📌 Inquiry: ${introNote}` : '',
    selectedWork ? `✅ Selected Service: ${selectedWork}` : '✅ Reply with Number (01 - 06):'
  ].filter((line) => line !== undefined);

  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(lines.join('\n'))}`;
}
