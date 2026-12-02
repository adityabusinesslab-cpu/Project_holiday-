'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { PhoneCall, Calendar, Menu, X, ChevronDown, Activity, ChevronRight } from 'lucide-react';
import { mainNavItems, treatmentNavItems } from '@/config/navigation.config';
import { siteConfig } from '@/config/site.config';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function Navbar() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = React.useState(false);
  const [mobileTreatmentsOpen, setMobileTreatmentsOpen] = React.useState(false);

  // Close mobile menu on route change
  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="group flex items-center space-x-3 focus-visible:outline-none shrink-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-medical-600 shadow-md shadow-medical-600/20 transition-transform duration-300 group-hover:scale-105">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-sans text-xl font-extrabold tracking-tight text-navy-900 leading-none">ÉLITE</span>
            <span className="text-[10px] tracking-[0.18em] font-bold text-medical-600 uppercase mt-0.5">
              Dental Clinic
            </span>
          </div>
        </Link>

        {/* Spacious Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8" aria-label="Main Navigation">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href;

            if (item.href === '/services') {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesDropdownOpen(true)}
                  onMouseLeave={() => setServicesDropdownOpen(false)}
                >
                  <Link
                    href="/services"
                    className={cn(
                      'inline-flex items-center py-2 text-sm font-bold transition-colors hover:text-medical-600',
                      isActive ? 'text-medical-600 font-extrabold' : 'text-navy-900/80'
                    )}
                  >
                    <span>Treatments</span>
                    <ChevronDown className="ml-1 h-3.5 w-3.5 transition-transform duration-200" />
                  </Link>

                  {/* Treatments Desktop Dropdown */}
                  {servicesDropdownOpen && (
                    <div className="absolute top-full left-0 w-80 pt-2 animate-in fade-in zoom-in-95 duration-200">
                      <div className="rounded-2xl bg-white p-3 shadow-xl border border-slate-200">
                        {treatmentNavItems.map((treatment) => (
                          <Link
                            key={treatment.href}
                            href={treatment.href}
                            className="block rounded-xl p-3 hover:bg-medical-50 transition-colors group"
                          >
                            <div className="text-sm font-bold text-navy-900 group-hover:text-medical-600">
                              {treatment.title}
                            </div>
                            <div className="text-xs text-slate-500 mt-0.5 line-clamp-1">
                              {treatment.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'py-2 text-sm font-bold transition-colors hover:text-medical-600',
                  isActive ? 'text-medical-600 font-extrabold' : 'text-navy-900/80'
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Telephone / Book CTA */}
        <div className="hidden sm:flex items-center space-x-4 lg:space-x-6 shrink-0">
          <a
            href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
            className="flex items-center text-xs font-bold tracking-wide text-navy-900 hover:text-medical-600 transition-colors"
          >
            <PhoneCall className="mr-1.5 h-4 w-4 text-medical-600" />
            <span>{siteConfig.contact.phone}</span>
          </a>

          <Link href="/book">
            <Button variant="gold" size="sm" className="font-bold text-xs sm:text-sm tracking-normal whitespace-nowrap px-4 sm:px-6 shadow-md shadow-medical-600/20 min-h-[40px]">
              <Calendar className="mr-1.5 sm:mr-2 h-4 w-4" />
              <span>Book Appointment</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Hamburger Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2 text-navy-900 hover:text-medical-600 hover:bg-slate-100 rounded-xl focus:outline-none transition-colors"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Drawer & Overlay */}
      {mobileMenuOpen && (
        <>
          {/* Backdrop Overlay */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden fixed inset-0 top-[65px] bg-slate-900/40 backdrop-blur-xs z-40"
          />

          {/* Drawer Menu Container */}
          <div className="lg:hidden fixed inset-x-0 top-[65px] bg-white border-b border-slate-200 p-5 shadow-2xl z-50 max-h-[calc(100vh-5rem)] overflow-y-auto animate-in slide-in-from-top-2 duration-200 select-none">
            <div className="flex flex-col space-y-2">
              {mainNavItems.map((item) => {
                if (item.href === '/services') {
                  return (
                    <div key={item.href} className="space-y-1">
                      <div className="flex items-center justify-between">
                        <Link
                          href="/services"
                          onClick={() => setMobileMenuOpen(false)}
                          className={cn(
                            'flex-1 px-4 py-3 text-base font-bold rounded-xl transition-colors',
                            pathname === '/services'
                              ? 'bg-medical-50 text-medical-600 font-extrabold'
                              : 'text-navy-900 hover:bg-slate-50'
                          )}
                        >
                          Treatments & Services
                        </Link>
                        <button
                          onClick={() => setMobileTreatmentsOpen(!mobileTreatmentsOpen)}
                          className="p-2 text-slate-500 hover:text-slate-900 rounded-lg"
                        >
                          <ChevronDown className={cn('h-5 w-5 transition-transform duration-200', mobileTreatmentsOpen && 'rotate-180')} />
                        </button>
                      </div>

                      {/* Mobile Treatments Accordion */}
                      {mobileTreatmentsOpen && (
                        <div className="pl-4 space-y-1 border-l-2 border-medical-200 ml-4 py-1">
                          {treatmentNavItems.map((treatment) => (
                            <Link
                              key={treatment.href}
                              href={treatment.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className="flex items-center justify-between px-3 py-2 text-xs font-bold text-slate-700 hover:text-medical-600 hover:bg-medical-50/50 rounded-lg"
                            >
                              <span>{treatment.title}</span>
                              <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      'px-4 py-3 text-base font-bold rounded-xl transition-colors',
                      pathname === item.href
                        ? 'bg-medical-50 text-medical-600 font-extrabold'
                        : 'text-navy-900 hover:bg-slate-50'
                    )}
                  >
                    {item.title}
                  </Link>
                );
              })}

              <div className="pt-4 border-t border-slate-100 flex flex-col space-y-3">
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/[^0-9+]/g, '')}`}
                  className="flex items-center justify-center p-3 text-xs font-bold text-navy-900 bg-slate-100 rounded-xl"
                >
                  <PhoneCall className="mr-2 h-4 w-4 text-medical-600" />
                  <span>Call {siteConfig.contact.phone}</span>
                </a>

                <Link href="/book" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="gold" className="w-full font-bold text-sm h-12 shadow-md shadow-medical-600/20">
                    <Calendar className="mr-2 h-4 w-4" />
                    <span>Book Appointment</span>
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
