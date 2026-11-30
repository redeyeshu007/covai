import React from 'react';
import { Container } from '@/components/common/Container';
import { SectionHeader } from '@/components/common/SectionHeader';
import { companyStats, companyValues } from '@/data/company';
import { CheckCircle2 } from 'lucide-react';

export const WhyChooseUsSection: React.FC = () => {
  return (
    <section className="py-20 bg-secondary-bg border-y border-border-subtle">
      <Container>
        <SectionHeader
          badge="Why Covai Airconditioners"
          title="The Standard in Industrial HVAC Engineering"
          subtitle="Backed by nearly two decades of engineering rigour, verified installations, and direct factory partnerships."
          align="center"
        />

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {companyStats.map((stat, idx) => (
            <div
              key={idx}
              className="bg-white p-6 rounded-lg border border-border-subtle text-center shadow-xs"
            >
              <div className="text-3xl sm:text-4xl font-extrabold text-industrial-red tracking-tight">
                {stat.value}
              </div>
              <p className="mt-2 text-xs sm:text-sm font-medium text-steel-grey">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Pillars / Values Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {companyValues.map((value, idx) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-lg border border-border-subtle flex items-start gap-4"
            >
              <div className="p-2 rounded-md bg-industrial-red-light text-industrial-red shrink-0">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-base font-bold text-primary-text mb-2">{value.title}</h3>
                <p className="text-sm text-steel-grey leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
