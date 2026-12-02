'use client';

import Link from 'next/link';
import { SectionHeader } from '@/components/shared/section-header';
import { GlassCard } from '@/components/shared/glass-card';
import { ScrollReveal } from '@/components/shared/scroll-reveal';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Activity, ShieldCheck, Smile, Crown, ArrowRight, Check } from 'lucide-react';
import { servicesData } from '@/constants/services.data';

export function ServicesGrid() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles':
        return <Activity className="h-6 w-6 text-medical-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="h-6 w-6 text-medical-600" />;
      case 'Smile':
        return <Smile className="h-6 w-6 text-medical-600" />;
      case 'Crown':
        return <Crown className="h-6 w-6 text-medical-600" />;
      default:
        return <Activity className="h-6 w-6 text-medical-600" />;
    }
  };

  return (
    <section className="py-12 sm:py-20 lg:py-24 bg-slate-50/50 relative overflow-hidden">
      <div className="container relative z-10 px-4 sm:px-6">
        <ScrollReveal direction="up" delay={0.1}>
          <SectionHeader
            badge="Clinical Treatments"
            title="Comprehensive Dental Services"
            highlightTitle="Engineered For Lifelong Health."
            description="Every clinical procedure is performed using 3D guided technology, biocompatible materials, and gentle pain-free protocols."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 lg:gap-8">
          {servicesData.map((service, index) => (
            <ScrollReveal key={service.id} direction="up" delay={0.1 * index + 0.2}>
              <GlassCard variant="standard" className="flex flex-col justify-between group h-full p-4 sm:p-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-2xl bg-medical-50 border border-medical-200 group-hover:scale-105 transition-transform duration-300 shrink-0">
                      {getIcon(service.iconName)}
                    </div>
                    {service.popular && <Badge variant="gold" className="text-[10px] sm:text-xs">Popular Choice</Badge>}
                  </div>

                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-medical-600">
                      {service.category}
                    </span>
                    <h3 className="font-sans text-xl sm:text-2xl font-bold text-navy-900 mt-1 group-hover:text-medical-600 transition-colors">
                      {service.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                    {service.shortDescription}
                  </p>

                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {service.features.slice(0, 2).map((feat, idx) => (
                      <li key={idx} className="flex items-start space-x-2 text-xs text-slate-700">
                        <Check className="h-4 w-4 text-medical-600 shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-bold text-navy-900">{feat.title}:</strong> {feat.description}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 sm:pt-6 mt-4 sm:mt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[10px] sm:text-[11px] uppercase tracking-wider text-slate-400 block font-bold">Procedure Starting From</span>
                    <span className="font-sans text-lg sm:text-xl font-bold text-medical-600">
                      ${service.startingPrice.toLocaleString()}
                    </span>
                  </div>

                  <Link href={`/services/${service.slug}`} className="w-full sm:w-auto">
                    <Button variant="ghost" size="sm" className="group/btn font-bold text-xs w-full sm:w-auto justify-between sm:justify-start">
                      <span>View Details</span>
                      <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover/btn:translate-x-1 text-medical-600" />
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal direction="up" delay={0.5}>
          <div className="mt-10 sm:mt-14 text-center">
            <Link href="/services">
              <Button variant="gold" size="lg" className="font-bold text-xs sm:text-sm px-6 sm:px-8 h-12 sm:h-14 shadow-lg shadow-medical-600/20">
                <span>Explore All Treatments</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
