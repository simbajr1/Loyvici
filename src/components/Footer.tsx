import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { BRAND_ASSETS } from '../data/loyviciContent';
import { PageRoute } from '../types';
import { ResilientBrandImage } from './BrandVisuals';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenRateCard: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenRateCard }) => {
  return (
    <footer className="border-t border-white/10 bg-[#141118] text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-16">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand column using Monochrome Black circular logo */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-4">
              <ResilientBrandImage
                src={BRAND_ASSETS.monochromeBlack}
                alt="LoyVici Monochrome Emblem"
                className="h-20 w-20 rounded-full object-contain"
              />
              <div>
                <p className="font-display text-2xl font-bold tracking-tight text-white">
                  LoyVici
                </p>
                <p className="font-script text-lg text-[#03B5E5]">
                  Design, defined.
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-white/75">
              A creative design, research and innovation ecosystem helping organisations
              turn ideas, evidence and social challenges into things people can see,
              understand and act on.
            </p>
          </div>

          {/* Dimensions */}
          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-[#03B5E5]">
              Four Dimensions
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('studio')}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#03B5E5]"
                >
                  <span>01. LoyVici Studio — Create</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#03B5E5]"
                >
                  <span>02. LoyVici Products — Build</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('impact')}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#03B5E5]"
                >
                  <span>03. LoyVici Impact — Influence</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('community')}
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#03B5E5]"
                >
                  <span>04. LoyVici Community — Enable</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-[#03B5E5]">
              Collaborate
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-white/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('home')}
                  className="transition-colors hover:text-[#03B5E5]"
                >
                  Home Overview
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="transition-colors hover:text-[#03B5E5]"
                >
                  Get in Touch
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenRateCard}
                  className="transition-colors hover:text-[#03B5E5]"
                >
                  View Business Rate Card
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} LoyVici. Human agency and creativity make ideas
            become tangible.
          </p>
          <p className="text-white/60">
            Studio · Products · Impact · Community
          </p>
        </div>
      </div>
    </footer>
  );
};
