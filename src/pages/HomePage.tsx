import React, { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  APPROACH_STEPS,
  BRAND_ASSETS,
  DIMENSIONS,
  SELECTED_WORK,
} from '../data/loyviciContent';
import { PageRoute, WorkCategory, WorkProject } from '../types';
import {
  DimensionCornerMark,
  EditorialMotifArtwork,
  ResilientBrandImage,
} from '../components/BrandVisuals';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onSelectWork: (project: WorkProject) => void;
}

const WORK_CATEGORIES: WorkCategory[] = [
  'All',
  'Identities & Experiences',
  'Digital Products & Tools',
  'Research & Storytelling',
  'Community Innovation',
];

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onSelectWork,
}) => {
  const [activeCategory, setActiveCategory] = useState<WorkCategory>('All');

  const filteredWork =
    activeCategory === 'All'
      ? SELECTED_WORK
      : SELECTED_WORK.filter((item) => item.category === activeCategory);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="border-b border-[#141118]/10 bg-white">
        <div className="mx-auto grid max-w-[1200px] items-stretch gap-12 px-6 py-16 lg:grid-cols-12 lg:py-24">
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#730170]">
              Creative Design · Research · Innovation Ecosystem
            </p>
            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.25rem,4.1vw,3.75rem)] leading-[1.08] font-bold tracking-tight text-balance text-[#141118]">
              Human agency and creativity make ideas become tangible.{' '}
              <span className="text-[#730170]">We make that happen.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#554F5C] sm:text-lg">
              LoyVici works across design, technology, research and human ingenuity
              to help organisations and communities turn possibilities into things
              people can see, understand and act on.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#730170] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#520050] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#730170]"
              >
                <span>Let&apos;s make something happen</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <a
                href="#dimensions"
                className="inline-flex items-center gap-2 rounded-lg border border-[#141118]/15 px-5 py-3 text-sm font-semibold text-[#141118] transition-colors duration-150 hover:border-[#730170] hover:text-[#730170]"
              >
                <span>Explore our 4 dimensions</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Focal Brand Card showcasing LoyVici Primary Logo & Monochrome Crest */}
          <div className="flex items-stretch lg:col-span-5">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-[#141118]/10 bg-[#F2F1F5] p-8 sm:p-10">
              <div className="flex items-center justify-between text-xs font-medium text-[#554F5C]">
                <span>Brand Identity</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#027FA3]">Studio · Products · Impact · Community</span>
              </div>

              <div className="my-8 flex items-center justify-center rounded-xl bg-white p-8 shadow-xs">
                <ResilientBrandImage
                  src={BRAND_ASSETS.primaryLogo}
                  alt="LoyVici — Design, defined. Primary Logo"
                  className="max-h-56 w-auto object-contain"
                />
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-[#141118]/10 pt-5">
                <p className="text-xs leading-relaxed text-[#554F5C]">
                  From identities and digital products to social research and
                  community-led innovation.
                </p>
                <ResilientBrandImage
                  src={BRAND_ASSETS.monochromeWhite}
                  alt="LoyVici Monochrome Seal"
                  className="h-12 w-12 shrink-0 rounded-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Who We Are Section */}
      <section className="border-b border-[#141118]/10 bg-[#FAFAFB] py-20 lg:py-24">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
              Who We Are
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-[#141118] sm:text-4xl">
              We bring ideas to life.
            </h2>

            {/* Our belief */}
            <div className="mt-8 rounded-2xl border border-[#730170]/20 bg-white p-6 sm:p-7">
              <p className="text-xs font-semibold tracking-wide text-[#730170]">
                Our belief
              </p>
              <p className="mt-3 text-base leading-relaxed font-medium text-[#141118]">
                We believe people are the greatest drivers of innovation. With the
                right ideas, tools and opportunities, creativity can move beyond
                imagination and become something tangible.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center space-y-5 text-base leading-[1.7] text-[#141118] sm:text-lg lg:col-span-7">
            <p>
              LoyVici is a creative design, research and innovation ecosystem helping
              organisations turn ideas, evidence and social challenges into things
              people can see, understand and act on.
            </p>
            <p className="text-[#554F5C]">
              We work at the intersection of creativity, design, technology and
              research to make complex things accessible, meaningful and useful.
            </p>
            <p className="text-[#554F5C]">
              From building brands and digital experiences to developing practical
              tools, shaping public conversations and supporting community-led
              innovation, we believe creativity is more than expression. It is a way
              to solve problems, unlock possibilities and create change.
            </p>
          </div>
        </div>
      </section>

      {/* 3. LoyVici in 4 Dimensions */}
      <section
        id="dimensions"
        className="border-b border-[#141118]/10 bg-white py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-wide text-[#730170]">
                LoyVici in 4 Dimensions
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-[#141118] sm:text-4xl">
                Ideas take different forms. We help bring them to life.
              </h2>
            </div>
            <div className="space-y-4 text-base leading-relaxed text-[#554F5C] lg:col-span-6">
              <p>
                From creative expression to practical innovation, from organisational
                communication to community-led change, we work across design,
                technology, research and human ingenuity to make ideas tangible.
              </p>
              <p>
                We don&apos;t believe in one-size-fits-all solutions. Different
                challenges require different approaches, and our four dimensions allow
                us to respond with the right mix of creative thinking, practical tools
                and collaborative action.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {DIMENSIONS.map((dim) => (
              <article
                key={dim.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#141118]/12 bg-[#FAFAFB] p-8 transition-colors duration-150 hover:border-[#730170]/50 hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wide tabular-nums">
                      <span
                        className={
                          dim.accentColor === 'purple'
                            ? 'text-[#730170]'
                            : 'text-[#027FA3]'
                        }
                      >
                        {dim.number}
                      </span>
                      <span aria-hidden="true" className="text-[#554F5C]">
                        ·
                      </span>
                      <span className="text-[#554F5C]">{dim.verb}</span>
                    </div>
                    <DimensionCornerMark variant={dim.accentColor} />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold text-[#141118] sm:text-3xl">
                    {dim.name}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-[#730170]">
                    {dim.tagline}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#554F5C]">
                    {dim.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-[#141118]/10 pt-5">
                  <button
                    type="button"
                    onClick={() => onNavigate(dim.id)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#141118] transition-colors group-hover:text-[#730170] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#730170]"
                  >
                    <span>{dim.ctaLabel}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Our Approach */}
      <section className="bg-[#141118] py-20 text-white lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wide text-[#03B5E5]">
                Our Approach
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance text-white sm:text-4xl">
                Every idea begins with a question.
              </h2>
            </div>
            <div className="flex items-center lg:col-span-7">
              <p className="text-base leading-relaxed text-white/80 sm:text-lg">
                Through curiosity, human insight and creative experimentation, we give
                possibilities the space and shape to become reality.
              </p>
            </div>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {APPROACH_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-white/12 bg-white/[0.03] p-6"
              >
                <p className="font-display text-3xl font-bold tabular-nums text-[#03B5E5]">
                  {step.number}
                </p>
                <h3 className="mt-4 font-display text-xl font-bold text-white">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selected Work */}
      <section className="border-b border-[#141118]/10 bg-[#FAFAFB] py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#730170]">
                Selected Work
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#141118] sm:text-4xl">
                Ideas in action.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#554F5C]">
                Every project starts somewhere: a question, a challenge, an
                opportunity or an idea waiting to take shape. Here&apos;s a look at
                what happens when creative thinking meets purposeful action.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter selected work by category"
            className="mt-8 flex flex-wrap gap-2"
          >
            {WORK_CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#730170] ${
                    active
                      ? 'bg-[#730170] text-white'
                      : 'border border-[#141118]/12 bg-white text-[#554F5C] hover:border-[#730170]/40 hover:text-[#141118]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {filteredWork.map((project) => (
              <article
                key={project.id}
                className="group overflow-hidden rounded-2xl border border-[#141118]/12 bg-white transition-colors duration-150 hover:border-[#730170]/50"
              >
                <button
                  type="button"
                  onClick={() => onSelectWork(project)}
                  className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#730170]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-[#141118]/10">
                    <EditorialMotifArtwork
                      motif={project.motif}
                      className="transition-transform duration-200 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#554F5C]">
                        <span className="text-[#730170]">{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.dimension}</span>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-bold text-[#141118] group-hover:text-[#730170]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#554F5C]">
                        {project.summary}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t border-[#141118]/10 pt-4 text-xs font-semibold text-[#027FA3]">
                      <span>View project brief</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </div>
                  </div>
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing CTA */}
      <section className="bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="grid items-center gap-10 rounded-2xl border border-[#141118]/12 bg-[#F2F1F5] p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-display text-3xl font-bold tracking-tight text-balance text-[#141118] sm:text-4xl">
                Have an idea? Let&apos;s give it form.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#554F5C] sm:text-lg">
                Whether you have a challenge to solve, a product to develop, a story
                to tell, data to disseminate or an idea you want to explore,
                there&apos;s a place to begin with LoyVici.
              </p>
            </div>
            <div className="flex lg:col-span-4 lg:justify-end">
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-lg bg-[#730170] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#520050] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#730170]"
              >
                <span>Let&apos;s make something happen</span>
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
