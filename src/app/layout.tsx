import type { Metadata } from 'next';
import './globals.css';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { WhatsAppButton } from '@/components/layout/WhatsAppButton';
import { BackgroundDG } from '@/components/layout/BackgroundDG';
import { companyConfig } from '@/lib/data/company';

export const metadata: Metadata = {
  title: `${companyConfig.fullName} | ${companyConfig.tagline}`,
  description: 'Transform Your Ideas Into Digital Success. Web development, custom software engineering, AI solutions, digital marketing, IT support, and creative video production.',
  keywords: [
    'DG Digital Growth',
    'Digital Marketing Services',
    'Website Development Company',
    'SEO Services',
    'Software Development Services',
    'Freelance Website Developers',
    'IT Project Support',
    'Custom Software Development',
    'Video Production Services',
  ],
  authors: [{ name: companyConfig.fullName }],
  creator: companyConfig.fullName,
  openGraph: {
    title: `${companyConfig.fullName} — Transform Your Ideas Into Digital Success`,
    description: 'Complete digital growth and technology partner providing modern web development, software engineering, AI automation, and performance marketing.',
    url: 'https://dgdigitalgrowth.com',
    siteName: companyConfig.fullName,
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: companyConfig.fullName,
    description: companyConfig.tagline,
    url: 'https://dgdigitalgrowth.com',
    email: companyConfig.salesEmail,
    telephone: companyConfig.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: companyConfig.address,
      addressCountry: 'IN'
    },
    openingHours: 'Mo,Tu,We,Th,Fr,Sa 09:00-19:00',
    priceRange: '$$',
    sameAs: [
      companyConfig.socialLinks.linkedin,
      companyConfig.socialLinks.twitter,
      companyConfig.socialLinks.github
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-white text-slate-900 antialiased min-h-screen flex flex-col selection:bg-orange-500/20 selection:text-orange-900 relative">
        <BackgroundDG />
        <Navbar />
        <main className="flex-1 relative z-10">{children}</main>
        <div className="relative z-10">
          <Footer />
        </div>
        <WhatsAppButton />
      </body>
    </html>
  );
}
