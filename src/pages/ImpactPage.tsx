import React, { useState } from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import {
  BRAND_ASSETS,
  IMPACT_LAB_FORMS,
  IMPACT_LAB_THEMES,
  IMPACT_PRACTICES,
} from '../data/loyviciContent';
import { InquiryTrack, PageRoute } from '../types';
import { ResilientBrandImage } from '../components/BrandVisuals';

interface ImpactPageProps {
  onNavigate: (page: PageRoute) => void;
  onStartInquiry: (track: InquiryTrack, contextLabel: string) => void;
}

export const ImpactPage: React.FC<ImpactPageProps> = ({
  onNavigate,
  onStartInquiry,
}) => {
  const [activeThemeIndex, setActiveThemeIndex] = useState(0);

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
                <span>03 · INFLUENCE</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#027FA3]">LoyVici Impact</span>
              </div>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-balance text-[#141118]">
                We design for social change.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#141118] sm:text-lg">
                We investigate the issues shaping our world, bring important stories
                to the forefront and turn knowledge into influence and action.
              </p>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#554F5C]">
                LoyVici Impact is our social research, advocacy and public-interest
                practice. We explore complex social challenges, investigate emerging
                opportunities and use research, creativity and communication to make
                important issues visible, understandable and actionable.
              </p>
              <div className="mt-8">
                <button
                  type="button"
                  onClick={() =>
                    onStartInquiry(
                      'collaboration',
                      'LoyVici Impact — Research & Advocacy Partnership'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#730170] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
                >
                  <span>Explore a partnership with LoyVici Impact</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#141118]/12 bg-[#141118] p-8 text-center text-white">
                <ResilientBrandImage
                  src={BRAND_ASSETS.monochromeBlack}
                  alt="LoyVici Impact Emblem"
                  className="mx-auto h-24 w-24 rounded-full object-contain"
                />
                <p className="mt-5 font-display text-xl font-bold text-white">
                  LoyVici Impact
                </p>
                <p className="mt-1 text-xs font-medium text-[#03B5E5]">
                  Research · Advocacy · Public-Interest Design
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Practice Areas A-E */}
      <section className="border-b border-[#141118]/10 bg-[#FAFAFB] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
              Practice Areas
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#141118] sm:text-4xl">
              Evidence, storytelling and public engagement
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {IMPACT_PRACTICES.map((practice, idx) => (
              <article
                key={practice.code}
                className={`rounded-2xl border border-[#141118]/12 bg-white p-7 sm:p-8 ${
                  idx === IMPACT_PRACTICES.length - 1 ? 'md:col-span-2' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#730170]/10 font-display text-sm font-bold text-[#730170]">
                    {practice.code}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#141118] sm:text-2xl">
                    {practice.title}
                  </h3>
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#554F5C]">
                  {practice.summary}
                </p>
                <ul
                  className={`mt-5 grid gap-2.5 border-t border-[#141118]/10 pt-5 ${
                    idx === IMPACT_PRACTICES.length - 1
                      ? 'sm:grid-cols-2 lg:grid-cols-4'
                      : 'sm:grid-cols-2'
                  }`}
                >
                  {practice.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-[#141118]"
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

      {/* Introducing: LoyVici Impact Lab */}
      <section className="bg-[#141118] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#03B5E5]">
                Introducing
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
                LoyVici Impact Lab
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/85">
                The LoyVici Impact Lab is our research and creative exploration space,
                examining social and development challenges through a Pan-African
                lens.
              </p>
              <p className="mt-3 text-base leading-relaxed text-white/75">
                We are particularly interested in how people experience, interact with
                and shape the systems around them, especially in African cities and
                communities.
              </p>
            </div>

            <div className="rounded-2xl border border-white/12 bg-white/[0.04] p-7 lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#03B5E5]">
                What we cover at the lab
              </p>
              <p className="mt-1 text-sm text-white/75">
                A small research and creative lab exploring themes through a
                Pan-African lens:
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {IMPACT_LAB_THEMES.map((theme, index) => (
                  <button
                    key={theme.number}
                    type="button"
                    onClick={() => setActiveThemeIndex(index)}
                    className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      activeThemeIndex === index
                        ? 'bg-[#03B5E5] text-[#141118]'
                        : 'border border-white/15 text-white/80 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {theme.number}. {theme.title}
                  </button>
                ))}
              </div>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-display text-xl font-bold text-white">
                  {IMPACT_LAB_THEMES[activeThemeIndex].title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {IMPACT_LAB_THEMES[activeThemeIndex].description}
                </p>
                <p className="mt-4 text-xs font-medium text-[#03B5E5]">
                  {IMPACT_LAB_THEMES[activeThemeIndex].tags.join(' · ')}
                </p>
              </div>
            </div>
          </div>

          {/* Our work takes different forms */}
          <div className="mt-16 border-t border-white/12 pt-12">
            <h3 className="font-display text-2xl font-bold text-white">
              Our work takes different forms
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
              {IMPACT_LAB_FORMS.map((form) => (
                <div
                  key={form.title}
                  className="rounded-xl border border-white/12 bg-white/[0.03] p-5"
                >
                  <h4 className="font-display text-lg font-bold text-[#03B5E5]">
                    {form.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-white/75">
                    {form.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Who we work with & CTA */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 rounded-2xl border border-[#141118]/12 bg-[#FAFAFB] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#730170]">
                Who we work with
              </p>
              <p className="mt-3 text-base leading-relaxed text-[#141118] sm:text-lg">
                Development partners, NGOs, research institutions, governments, civil
                society organisations, urban practitioners, policymakers, educators and
                communities.
              </p>
            </div>
            <div className="flex flex-col justify-between gap-5 border-t border-[#141118]/10 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#141118]">
                  Have an issue worth exploring?
                </h2>
                <p className="mt-2 text-base text-[#554F5C]">
                  Let&apos;s investigate the challenge, uncover the insights and
                  create something that moves the conversation forward.
                </p>
              </div>
              <div>
                <button
                  type="button"
                  onClick={() =>
                    onStartInquiry(
                      'collaboration',
                      'LoyVici Impact — Research & Advocacy Partnership'
                    )
                  }
                  className="inline-flex items-center gap-2 rounded-lg bg-[#730170] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
                >
                  <span>Explore a partnership with LoyVici Impact</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
