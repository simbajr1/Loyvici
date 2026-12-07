import React from 'react';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { BRAND_ASSETS, PRODUCTS_CATEGORIES } from '../data/loyviciContent';
import { InquiryTrack, PageRoute, ResourceCatalogKey } from '../types';
import { ResilientBrandImage } from '../components/BrandVisuals';

interface ProductsPageProps {
  onNavigate: (page: PageRoute) => void;
  onStartInquiry: (track: InquiryTrack, contextLabel: string) => void;
  onBrowseResource: (key: ResourceCatalogKey) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({
  onNavigate,
  onStartInquiry,
  onBrowseResource,
}) => {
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
                <span>02 · BUILD</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#730170]">LoyVici Products</span>
              </div>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.1] font-bold tracking-tight text-balance text-[#141118]">
                We create tools people can use.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#554F5C] sm:text-lg">
                Knowledge is valuable. But its real power lies in what people can do
                with it. From digital resources and practical toolkits to publications,
                templates and creative products, we turn knowledge into useful things.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBrowseResource('reports')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#730170] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
                >
                  <span>Browse Ready-to-Use Resources</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onStartInquiry('custom-resource', 'LoyVici Products — Custom Tool Inquiry')
                  }
                  className="inline-flex items-center gap-2 rounded-lg border border-[#141118]/15 px-5 py-3 text-sm font-semibold text-[#141118] transition-colors hover:border-[#03B5E5] hover:text-[#027FA3]"
                >
                  <span>Request a Custom Product</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-4">
              <div className="rounded-2xl border border-[#03B5E5]/30 bg-[#EFF8FB] p-8 text-center">
                <ResilientBrandImage
                  src={BRAND_ASSETS.monochromeWhite}
                  alt="LoyVici Products Seal"
                  className="mx-auto h-24 w-24 rounded-full object-contain"
                />
                <p className="mt-5 font-display text-xl font-bold text-[#141118]">
                  We create ready-to-use resources
                </p>
                <p className="mt-1 text-xs font-medium text-[#027FA3]">
                  Toolkits · Publications · Templates · Visual Systems
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Categories A-F */}
      <section className="border-b border-[#141118]/10 bg-[#FAFAFB] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#730170]">
              What We Build
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#141118] sm:text-4xl">
              Practical resources across six product lines
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PRODUCTS_CATEGORIES.map((category) => (
              <article
                key={category.code}
                className="flex flex-col justify-between rounded-2xl border border-[#141118]/12 bg-white p-7"
              >
                <div>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#03B5E5]/15 font-display text-sm font-bold text-[#027FA3]">
                      {category.code}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#141118]">
                      {category.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-[#554F5C]">
                    {category.summary}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#141118]/10 pt-4">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-sm text-[#141118]"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#730170]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Beyond services: Products with a life of their own */}
      <section className="bg-[#141118] py-20 text-white">
        <div className="mx-auto grid max-w-[1200px] items-center gap-10 px-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold tracking-wide text-[#03B5E5]">
              Beyond services
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold text-balance text-white sm:text-4xl">
              Products with a life of their own
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
              Our products are built to keep working long after a single engagement—giving
              teams, educators, advocates, and creators reusable templates, toolkits,
              and knowledge systems they can adapt and deploy independently.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#03B5E5] px-6 py-3.5 text-sm font-semibold text-[#141118] transition-colors hover:bg-[#38c7ee]"
            >
              <span>Explore Resource Catalog</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
