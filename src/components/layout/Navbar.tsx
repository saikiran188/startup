'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { servicesData } from '@/lib/data/services';
import { IconRenderer } from '../ui/IconRenderer';
import { Menu, X, ChevronDown, ArrowRight, Calendar } from 'lucide-react';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setServicesDropdown(false);
  }, [pathname]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services', isDropdown: true },
    { name: 'Projects', href: '/projects' },
    { name: 'Process', href: '/process' },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 py-3 shadow-sm'
          : 'bg-white/60 backdrop-blur-md py-4 border-b border-slate-200/40'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-xl overflow-hidden border border-orange-500/30 bg-[#0d0d10] p-0.5 transition-transform duration-300 group-hover:scale-105 shadow-md shadow-orange-500/15">
              <img
                src="/images/dg-logo.jpg"
                alt="DG Digital Growth Logo"
                className="w-full h-full object-cover rounded-[10px]"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1.5">
                DG <span className="text-orange-600 font-semibold text-sm">Digital Growth</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-500 font-semibold">
                Grow Digital &bull; Grow More
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((link) => {
              if (link.isDropdown) {
                return (
                  <div
                    key={link.name}
                    className="relative group"
                    onMouseEnter={() => setServicesDropdown(true)}
                    onMouseLeave={() => setServicesDropdown(false)}
                  >
                    <Link
                      href={link.href}
                      className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                        pathname.startsWith('/services')
                          ? 'text-orange-600 bg-orange-50'
                          : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      {link.name}
                      <ChevronDown className="w-4 h-4 text-slate-400 group-hover:text-slate-700 transition-transform duration-200 group-hover:rotate-180" />
                    </Link>

                    {servicesDropdown && (
                      <div className="absolute top-full left-0 w-[540px] -ml-20 pt-2 z-50">
                        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xl grid grid-cols-2 gap-2">
                          {servicesData.map((service) => (
                            <Link
                              key={service.id}
                              href={`/services/${service.slug}`}
                              className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors group/item"
                            >
                              <div className="p-2 rounded-lg bg-orange-50 text-orange-600 group-hover/item:bg-orange-100">
                                <IconRenderer name={service.icon} className="w-4 h-4" />
                              </div>
                              <div>
                                <h4 className="text-xs font-semibold text-slate-800 group-hover/item:text-orange-600 flex items-center gap-1">
                                  {service.title}
                                </h4>
                                <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">
                                  {service.shortDescription}
                                </p>
                              </div>
                            </Link>
                          ))}
                          <div className="col-span-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs px-2">
                            <span className="text-slate-500">Looking for custom scope?</span>
                            <Link
                              href="/services"
                              className="text-orange-600 hover:text-orange-500 font-semibold flex items-center gap-1"
                            >
                              All Services Overview <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    pathname === link.href
                      ? 'text-orange-600 bg-orange-50'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/consultation"
              className="text-xs font-semibold text-slate-700 hover:text-slate-900 px-3 py-2 rounded-lg hover:bg-slate-100 flex items-center gap-1.5 transition-colors"
            >
              <Calendar className="w-3.5 h-3.5 text-orange-600" />
              Book Call
            </Link>
            <Link
              href="/request-quote"
              className="relative inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white transition-all bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 rounded-lg shadow-md shadow-orange-600/20 hover:shadow-orange-600/35 hover:scale-[1.02] active:scale-[0.98]"
            >
              Request a Quote
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <Link
              href="/request-quote"
              className="text-xs font-semibold bg-orange-600 text-white px-3 py-1.5 rounded-lg"
            >
              Quote
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-700 hover:text-slate-900 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 pt-3 pb-6 max-h-[85vh] overflow-y-auto shadow-lg">
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`px-3 py-2.5 rounded-lg text-sm font-medium ${
                  pathname === link.href ? 'bg-orange-50 text-orange-600' : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-2 pb-1 border-t border-slate-200 mt-2">
              <span className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold px-3">
                Our Services
              </span>
              <div className="mt-1 space-y-1">
                {servicesData.map((s) => (
                  <Link
                    key={s.id}
                    href={`/services/${s.slug}`}
                    className="flex items-center gap-2 px-3 py-2 text-xs text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg"
                  >
                    <IconRenderer name={s.icon} className="w-3.5 h-3.5 text-orange-600" />
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-2">
              <Link
                href="/consultation"
                className="w-full text-center py-2.5 text-xs font-semibold text-slate-800 bg-slate-100 hover:bg-slate-200 rounded-lg border border-slate-200"
              >
                Book a Free Consultation
              </Link>
              <Link
                href="/request-quote"
                className="w-full text-center py-2.5 text-xs font-semibold text-white bg-gradient-to-r from-orange-600 to-amber-600 rounded-lg shadow-md"
              >
                Request a Project Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
