import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, FileText } from 'lucide-react';
import {
  BRAND_ASSETS,
  CUSTOM_QUOTE_CRITERIA,
  RESOURCE_CATALOG,
} from '../data/loyviciContent';
import { InquiryTrack, ResourceCatalogKey } from '../types';
import { ResilientBrandImage } from '../components/BrandVisuals';

interface ContactPageProps {
  initialTrack: InquiryTrack;
  initialContext: string;
  onOpenRateCard: () => void;
  onBrowseResource: (key: ResourceCatalogKey) => void;
}

const TRACK_LABELS: Record<InquiryTrack, { title: string; subtitle: string }> = {
  quote: {
    title: 'Request a Project Quote',
    subtitle: 'CREATE / BUILD — Tell us what you are looking to achieve.',
  },
  'rate-card': {
    title: 'Request Business Rate Card',
    subtitle: 'WORK WITH US — Receive a full overview of services and rates.',
  },
  collaboration: {
    title: 'Collaborate With Us',
    subtitle: 'PARTNERSHIPS — Explore research, advocacy or creative collaboration.',
  },
  community: {
    title: 'Get Involved',
    subtitle: 'ENABLE — Join community initiatives, workshops or social innovation.',
  },
  'custom-resource': {
    title: 'Request a Custom-Made Resource',
    subtitle: 'Tailored templates, toolkits, visual assets or publication systems.',
  },
};

export const ContactPage: React.FC<ContactPageProps> = ({
  initialTrack,
  initialContext,
  onOpenRateCard,
  onBrowseResource,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<InquiryTrack>(initialTrack);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [dimension, setDimension] = useState('LoyVici Studio (Create)');
  const [message, setMessage] = useState(initialContext ? `${initialContext}\n\n` : '');
  const [errors, setErrors] = useState<{ name?: string; email?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSelectedTrack(initialTrack);
    if (initialContext) {
      setMessage((prev) =>
        prev.includes(initialContext) ? prev : `${initialContext}\n\n${prev}`.trim()
      );
    }
  }, [initialTrack, initialContext]);

  const selectTrackAndScroll = (track: InquiryTrack, presetDimension?: string) => {
    setSelectedTrack(track);
    if (presetDimension) setDimension(presetDimension);
    setSubmitted(false);
    const formEl = document.getElementById('inquiry-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please share a brief note about your idea or request.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#141118]/10 bg-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-16 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-[#730170]">
              Get in Touch
            </p>
            <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-balance text-[#141118]">
              Let&apos;s make great things happen.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#141118] sm:text-lg">
              Have an idea, a challenge to solve, a project to develop or a change you
              want to create? We&apos;d love to hear about it.
            </p>
            <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#554F5C]">
              At LoyVici, we believe meaningful work begins with a conversation.
              Whether you&apos;re looking to create, build, influence or enable,
              let&apos;s explore what we can make possible together.
            </p>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#141118]/12 bg-[#F2F1F5] p-6">
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
                  Work With Us
                </p>
                <ResilientBrandImage
                  src={BRAND_ASSETS.icon}
                  alt="LoyVici Icon"
                  className="h-7 w-auto object-contain"
                />
              </div>
              <h2 className="mt-3 font-display text-xl font-bold text-[#141118]">
                View Our Business Rate Card
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#554F5C]">
                Looking for clarity on our services and professional rates? Get an
                overview of our offerings to help you plan your next project.
              </p>
              <button
                type="button"
                onClick={onOpenRateCard}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#730170] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
              >
                <FileText className="h-4 w-4" />
                <span>View Rate Card</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Different ideas. Different ways to collaborate. */}
      <section className="border-b border-[#141118]/10 bg-[#FAFAFB] py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#141118] sm:text-3xl">
              Different ideas. Different ways to collaborate.
            </h2>
            <p className="mt-2 text-base text-[#554F5C]">
              Not every conversation starts in the same place. Tell us what brings you
              here, and we&apos;ll help you find the right way forward.
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {/* Request a Project Quote */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#141118]/12 bg-white p-7">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#730170]">
                  CREATE / BUILD
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#141118]">
                  Request a Project Quote
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#554F5C]">
                  Have a creative project in mind? Tell us what you&apos;re looking to
                  achieve, and let&apos;s explore the scope, approach and
                  possibilities.
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-[#141118]/10 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    selectTrackAndScroll('quote', 'LoyVici Studio (Create)')
                  }
                  className="rounded-lg bg-[#730170] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#520050]"
                >
                  Request a Quote
                </button>
                <button
                  type="button"
                  onClick={onOpenRateCard}
                  className="rounded-lg border border-[#141118]/15 px-4 py-2 text-xs font-semibold text-[#141118] transition-colors hover:border-[#730170] hover:text-[#730170]"
                >
                  Request Rate Card
                </button>
              </div>
            </article>

            {/* Collaborate With Us */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#141118]/12 bg-white p-7">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
                  PARTNERSHIPS
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#141118]">
                  Collaborate With Us
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#554F5C]">
                  Are you an organisation, creative, researcher or changemaker with a
                  shared vision? Let&apos;s explore opportunities to work together.
                </p>
              </div>
              <div className="mt-6 border-t border-[#141118]/10 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    selectTrackAndScroll('collaboration', 'LoyVici Impact (Influence)')
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#141118] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#730170]"
                >
                  <span>Explore Collaboration</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>

            {/* Get Involved */}
            <article className="flex flex-col justify-between rounded-2xl border border-[#141118]/12 bg-white p-7">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#730170]">
                  ENABLE
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#141118]">
                  Get Involved
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#554F5C]">
                  Interested in community initiatives, social innovation or making a
                  difference? There&apos;s room for more voices, ideas and hands in the
                  work.
                </p>
              </div>
              <div className="mt-6 border-t border-[#141118]/10 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    selectTrackAndScroll('community', 'LoyVici Community (Enable)')
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#03B5E5] px-4 py-2 text-xs font-semibold text-[#141118] transition-colors hover:bg-[#38c7ee]"
                >
                  <span>Get Involved</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Resources for Organisations and Institutions */}
      <section className="border-b border-[#141118]/10 bg-white py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
              Resources for Organisations and Institutions
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#141118] sm:text-4xl">
              Equip your ideas with the right tools.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#554F5C]">
              From beautifully structured reports to practical research tools and
              purposeful illustrations, we help organisations turn complex work into
              clear, engaging and useful resources. Whether you need ready-to-use
              templates or customised materials developed around your
              organisation&apos;s needs, let&apos;s create resources that work for you.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {RESOURCE_CATALOG.map((item) => (
              <article
                key={item.key}
                className="flex flex-col justify-between rounded-2xl border border-[#141118]/12 bg-[#FAFAFB] p-7"
              >
                <div>
                  <p className="font-display text-sm font-bold tabular-nums text-[#730170]">
                    {item.index}
                  </p>
                  <h3 className="mt-2 font-display text-xl font-bold text-[#141118]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#554F5C]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-[#141118]/10 pt-5">
                  {item.ctaLabel && (
                    <button
                      type="button"
                      onClick={() => onBrowseResource(item.key)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#730170] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#520050]"
                    >
                      <span>{item.ctaLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#554F5C]">
                    <button
                      type="button"
                      onClick={onOpenRateCard}
                      className="underline decoration-[#141118]/25 underline-offset-4 transition-colors hover:text-[#730170]"
                    >
                      Download the rate card
                    </button>
                    <span aria-hidden="true">|</span>
                    <button
                      type="button"
                      onClick={() =>
                        selectTrackAndScroll(
                          'custom-resource',
                          'LoyVici Products (Build)'
                        )
                      }
                      className="font-semibold text-[#027FA3] underline decoration-[#03B5E5]/40 underline-offset-4 transition-colors hover:text-[#730170]"
                    >
                      Ready to create? Get in touch
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Custom-Made Resource Block */}
          <div className="mt-10 grid items-center gap-8 rounded-2xl border border-[#730170]/20 bg-[#F2F1F5] p-8 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-bold text-[#141118]">
                Can&apos;t find exactly what your organisation needs?
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#554F5C] sm:text-base">
                We also develop tailor-made resources aligned with your
                organisation&apos;s identity, objectives and audience. From complete
                research toolkits and reporting templates to bespoke illustration
                collections and communication systems, let&apos;s create something that
                works for your organisation.
              </p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#730170]">
                Custom projects are quoted according to:
              </p>
              <ul className="mt-3 space-y-2">
                {CUSTOM_QUOTE_CRITERIA.map((criterion) => (
                  <li
                    key={criterion}
                    className="flex items-start gap-2 text-sm text-[#141118]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#027FA3]" />
                    <span>{criterion}</span>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() =>
                  selectTrackAndScroll(
                    'custom-resource',
                    'LoyVici Products (Build)'
                  )
                }
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#730170] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
              >
                <span>Request a Custom-Made Resource</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Conversation / Inquiry Form */}
      <section id="inquiry-form" className="bg-[#FAFAFB] py-20">
        <div className="mx-auto max-w-[900px] px-6">
          <div className="rounded-2xl border border-[#141118]/12 bg-white p-7 sm:p-10">
            <p className="text-xs font-semibold tracking-wide text-[#730170]">
              Start a Conversation
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#141118] sm:text-3xl">
              {TRACK_LABELS[selectedTrack].title}
            </h2>
            <p className="mt-1.5 text-sm text-[#554F5C]">
              {TRACK_LABELS[selectedTrack].subtitle}
            </p>

            {/* Track Switcher */}
            <div className="mt-6 flex flex-wrap gap-2">
              {(Object.keys(TRACK_LABELS) as InquiryTrack[]).map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => {
                    setSelectedTrack(track);
                    setSubmitted(false);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                    selectedTrack === track
                      ? 'bg-[#730170] text-white'
                      : 'border border-[#141118]/12 bg-[#FAFAFB] text-[#554F5C] hover:text-[#141118]'
                  }`}
                >
                  {TRACK_LABELS[track].title}
                </button>
              ))}
            </div>

            {submitted ? (
              <div className="mt-8 rounded-2xl border border-[#03B5E5]/40 bg-[#EFF8FB] p-8">
                <div className="flex items-center gap-3">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#730170] text-white">
                    <Check className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#141118]">
                      Thank you, {name}. Your note has been recorded.
                    </h3>
                    <p className="text-sm text-[#554F5C]">
                      Track: {TRACK_LABELS[selectedTrack].title} · {dimension}
                    </p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#141118]">
                  We&apos;ve logged your inquiry for{' '}
                  <span className="font-semibold">{email}</span>. Our team will
                  review your brief and reply with next steps, scope options, or the
                  requested rate card details.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMessage('');
                  }}
                  className="mt-5 rounded-lg border border-[#141118]/20 bg-white px-4 py-2 text-xs font-semibold text-[#141118] transition-colors hover:bg-[#F2F1F5]"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-semibold text-[#141118]"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-[#141118]/20 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#141118] focus:border-[#730170] focus:bg-white focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-[#730170]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold text-[#141118]"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@organisation.org"
                      className="mt-1.5 w-full rounded-lg border border-[#141118]/20 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#141118] focus:border-[#730170] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-[#730170]">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-org"
                      className="block text-xs font-semibold text-[#141118]"
                    >
                      Organisation / Community (Optional)
                    </label>
                    <input
                      id="contact-org"
                      type="text"
                      value={organisation}
                      onChange={(e) => setOrganisation(e.target.value)}
                      placeholder="Organisation or initiative name"
                      className="mt-1.5 w-full rounded-lg border border-[#141118]/20 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#141118] focus:border-[#730170] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-dimension"
                      className="block text-xs font-semibold text-[#141118]"
                    >
                      Relevant Dimension
                    </label>
                    <select
                      id="contact-dimension"
                      value={dimension}
                      onChange={(e) => setDimension(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-[#141118]/20 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#141118] focus:border-[#730170] focus:bg-white focus:outline-none"
                    >
                      <option>LoyVici Studio (Create)</option>
                      <option>LoyVici Products (Build)</option>
                      <option>LoyVici Impact (Influence)</option>
                      <option>LoyVici Community (Enable)</option>
                      <option>Across Multiple Dimensions</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-semibold text-[#141118]"
                  >
                    Tell us about your idea, challenge, or resource need
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your goals, timeline, deliverables, or how you'd like to collaborate..."
                    className="mt-1.5 w-full rounded-lg border border-[#141118]/20 bg-[#FAFAFB] px-3.5 py-2.5 text-sm text-[#141118] focus:border-[#730170] focus:bg-white focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs font-medium text-[#730170]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#554F5C]">
                    We respond to all project, partnership, and community inquiries.
                  </p>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#730170] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
                  >
                    <span>Send Message</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
