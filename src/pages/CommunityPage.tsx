import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import {
  BRAND_ASSETS,
  COMMUNITY_BUILDS,
  COMMUNITY_GAINS,
  COMMUNITY_GROUPS,
  COMMUNITY_PROCESS,
} from '../data/loyviciContent';
import { InquiryTrack, PageRoute } from '../types';
import { ResilientBrandImage } from '../components/BrandVisuals';

interface CommunityPageProps {
  onNavigate: (page: PageRoute) => void;
  onStartInquiry: (track: InquiryTrack, contextLabel: string) => void;
}

const PROCESS_DETAILS: Record<string, string> = {
  Observe:
    'Walk neighbourhoods, listen to lived experiences, and notice how people currently work around everyday friction.',
  Understand:
    'Unpack root causes with community members rather than assuming solutions from the outside.',
  Design:
    'Sketch practical concepts together—visual tools, maps, campaigns, or service improvements.',
  Prototype:
    'Build quick, low-barrier versions using accessible design and digital tools.',
  Test:
    'Put prototypes in the hands of neighbours, customers, and peers to see what actually works.',
  Improve:
    'Refine details based on honest local feedback until the tool feels intuitive and useful.',
  Launch:
    'Release the finished digital resource, map, campaign, or business brand into the community.',
};

export const CommunityPage: React.FC<CommunityPageProps> = ({
  onNavigate,
  onStartInquiry,
}) => {
  const [activeStep, setActiveStep] = useState<string>('Observe');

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
              <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#027FA3]">
                <span>04 · ENABLE</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#730170]">LoyVici Community</span>
              </div>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-balance text-[#141118]">
                We build with communities.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#554F5C] sm:text-lg">
                Creativity is not reserved for experts. Everyone has the capacity to
                imagine, make and solve problems.
              </p>
              <blockquote className="mt-6 rounded-2xl border border-[#730170]/20 bg-[#F2F1F5] p-6 font-display text-lg leading-relaxed text-[#730170] sm:text-xl">
                “Bring a problem you understand. We will help you use creativity,
                design and technology to build something useful around it.”
              </blockquote>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#554F5C]">
                We believe innovation should not be limited to established businesses,
                institutions or people with access to specialised resources. It should
                be accessible to anyone with an idea, a problem worth solving and the
                willingness to explore possibilities.
              </p>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#141118]/10 bg-[#F2F1F5] p-8 text-center">
                <ResilientBrandImage
                  src={BRAND_ASSETS.primaryLogo}
                  alt="LoyVici Community Logo"
                  className="mx-auto max-h-40 w-auto object-contain"
                />
                <p className="mt-5 text-sm font-semibold text-[#141118]">
                  Accessible innovation through shared making
                </p>
                <button
                  type="button"
                  onClick={() =>
                    onStartInquiry(
                      'community',
                      'LoyVici Community — Join or Partner'
                    )
                  }
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#730170] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
                >
                  <span>Get involved with LoyVici Community</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who we work with */}
      <section className="border-b border-[#141118]/10 bg-[#FAFAFB] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#730170]">
              Who we work with at LoyVici Community
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#141118] sm:text-4xl">
              People with ideas, lived insight and initiative
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMMUNITY_GROUPS.map((group) => (
              <article
                key={group.title}
                className="rounded-2xl border border-[#141118]/12 bg-white p-6"
              >
                <h3 className="font-display text-xl font-bold text-[#141118]">
                  {group.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#554F5C]">
                  {group.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How we make it happen */}
      <section className="border-b border-[#141118]/10 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
                How we make it happen
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#141118] sm:text-4xl">
                From everyday challenges to practical solutions.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#554F5C]">
                Our process is hands-on, collaborative and iterative. We don&apos;t
                simply teach people about innovation; we create opportunities for them
                to experience it.
              </p>
            </div>

            <div className="rounded-2xl border border-[#141118]/12 bg-[#F2F1F5] p-6 sm:p-8 lg:col-span-7">
              <p className="text-xs font-semibold tracking-wide text-[#730170]">
                How we facilitate the process
              </p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {COMMUNITY_PROCESS.map((step, index) => (
                  <React.Fragment key={step}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(step)}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                        activeStep === step
                          ? 'bg-[#730170] text-white'
                          : 'bg-white text-[#141118] hover:bg-[#03B5E5]/15'
                      }`}
                    >
                      {step}
                    </button>
                    {index < COMMUNITY_PROCESS.length - 1 && (
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#554F5C]"
                        aria-hidden="true"
                      />
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="mt-6 rounded-xl bg-white p-5">
                <p className="font-display text-lg font-bold text-[#730170]">
                  Stage: {activeStep}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#141118]">
                  {PROCESS_DETAILS[activeStep]}
                </p>
              </div>
            </div>
          </div>

          {/* What can we build together & What participants gain */}
          <div className="mt-14 grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="font-display text-2xl font-bold text-[#141118]">
                What can we build together?
              </h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {COMMUNITY_BUILDS.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl border border-[#141118]/12 bg-[#FAFAFB] p-5"
                  >
                    <h4 className="font-display text-lg font-bold text-[#730170]">
                      {item.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#554F5C]">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-[#141118]/12 bg-[#141118] p-7 text-white sm:p-8 lg:col-span-6">
              <h3 className="font-display text-2xl font-bold text-white">
                What participants gain
              </h3>
              <ul className="mt-5 space-y-3">
                {COMMUNITY_GAINS.map((gain) => (
                  <li
                    key={gain}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-white/85"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#03B5E5]" />
                    <span>{gain}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* How to get involved */}
      <section className="bg-[#FAFAFB] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-[#03B5E5]/35 bg-white p-8 sm:p-12 md:flex-row md:items-center">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
                How to get involved
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-[#141118] sm:text-3xl">
                You don&apos;t have to have it all figured out. Start with what you
                know.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#554F5C]">
                Whether you have an idea, a skill to share, a problem to solve or
                simply want to learn by making, there is room to participate. Bring your
                curiosity, your experience and your ideas. Let&apos;s see what we can
                build together.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                onStartInquiry(
                  'community',
                  'LoyVici Community — Participant or Host Inquiry'
                )
              }
              className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#730170] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
            >
              <span>Get involved with LoyVici Community</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
