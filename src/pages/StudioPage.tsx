import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { BRAND_ASSETS, STUDIO_SERVICES } from '../data/loyviciContent';
import { InquiryTrack, PageRoute } from '../types';
import { ResilientBrandImage } from '../components/BrandVisuals';

interface StudioPageProps {
  onNavigate: (page: PageRoute) => void;
  onStartInquiry: (track: InquiryTrack, contextLabel: string) => void;
}

export const StudioPage: React.FC<StudioPageProps> = ({
  onNavigate,
  onStartInquiry,
}) => {
  const [selectedCode, setSelectedCode] = useState<string>('ALL');

  const visibleServices =
    selectedCode === 'ALL'
      ? STUDIO_SERVICES
      : STUDIO_SERVICES.filter((group) => group.code === selectedCode);

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#141118]/10 bg-white">
        <div className="mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-[#554F5C] transition-colors hover:text-[#730170]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to LoyVici Home</span>
          </button>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#730170]">
                <span>01 · CREATE</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#027FA3]">LoyVici Studio</span>
              </div>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-balance text-[#141118]">
                We design for organisations.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#554F5C] sm:text-lg">
                We build identities, experiences and communication that give ideas
                form and organisations a distinctive voice.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    onStartInquiry('quote', 'LoyVici Studio — Design Project Inquiry')
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#730170] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
                >
                  <span>Work with LoyVici Studio</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="flex justify-center lg:col-span-4">
              <div className="w-full rounded-2xl border border-[#141118]/10 bg-[#F2F1F5] p-8 text-center">
                <ResilientBrandImage
                  src={BRAND_ASSETS.icon}
                  alt="LoyVici Studio Mark"
                  className="mx-auto h-24 w-auto object-contain"
                />
                <p className="mt-5 font-display text-xl font-bold text-[#141118]">
                  LoyVici Studio
                </p>
                <p className="mt-1 text-xs font-medium text-[#730170]">
                  Create · Identities · Systems · Experiences
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What we do */}
      <section className="border-b border-[#141118]/10 bg-[#FAFAFB] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
                What we do
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#141118] sm:text-4xl">
                Six studio disciplines
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter studio disciplines"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCode === 'ALL'}
                onClick={() => setSelectedCode('ALL')}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                  selectedCode === 'ALL'
                    ? 'bg-[#730170] text-white'
                    : 'border border-[#141118]/12 bg-white text-[#554F5C] hover:text-[#141118]'
                }`}
              >
                All Practices
              </button>
              {STUDIO_SERVICES.map((s) => (
                <button
                  key={s.code}
                  type="button"
                  role="tab"
                  aria-selected={selectedCode === s.code}
                  onClick={() => setSelectedCode(s.code)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedCode === s.code
                      ? 'bg-[#730170] text-white'
                      : 'border border-[#141118]/12 bg-white text-[#554F5C] hover:text-[#141118]'
                  }`}
                >
                  {s.code}. {s.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {visibleServices.map((service) => (
              <article
                key={service.code}
                className="rounded-2xl border border-[#141118]/12 bg-white p-7 sm:p-8"
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#730170]/10 font-display text-sm font-bold text-[#730170]">
                    {service.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#141118] sm:text-2xl">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[#554F5C]">
                  {service.summary}
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-[#141118]/10 pt-5">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#141118]"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#027FA3]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Who we work with & What you get */}
      <section className="border-b border-[#141118]/10 bg-white py-20">
        <div className="mx-auto grid max-w-[1200px] gap-8 px-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#141118]/12 bg-[#FAFAFB] p-8">
            <p className="text-xs font-semibold tracking-wide text-[#730170]">
              Who we work with
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#141118] sm:text-lg">
              Organisations, NGOs, development partners, businesses, startups,
              institutions, entrepreneurs and initiatives looking for thoughtful design
              and communication solutions.
            </p>
          </div>
          <div className="rounded-2xl border border-[#141118]/12 bg-[#141118] p-8 text-white">
            <p className="text-xs font-semibold tracking-wide text-[#03B5E5]">
              What you get
            </p>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Distinctive identities, functional digital experiences, engaging
              communication materials and cohesive visual systems that help your
              organisation show up with purpose.
            </p>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#FAFAFB] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#730170]/25 bg-white p-8 sm:p-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <h2 className="font-display text-2xl font-bold text-[#141118] sm:text-3xl">
                Have a design project in mind?
              </h2>
              <p className="mt-3 text-base text-[#554F5C]">
                From a complete brand identity to a single communication campaign,
                let&apos;s create something meaningful.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartInquiry('quote', 'LoyVici Studio — Design Project Inquiry')
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#730170] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
            >
              <span>Work with LoyVici Studio</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
