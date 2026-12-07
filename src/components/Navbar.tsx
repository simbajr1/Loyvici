import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_ASSETS } from '../data/loyviciContent';
import { PageRoute } from '../types';

interface NavbarProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'studio', label: 'Studio' },
  { id: 'products', label: 'Products' },
  { id: 'impact', label: 'Impact' },
  { id: 'community', label: 'Community' },
];

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#141118]/10 bg-[#FAFAFB]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Single-line brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#730170]"
          aria-label="LoyVici Home"
        >
          <img
            src={BRAND_ASSETS.icon}
            alt=""
            referrerPolicy="no-referrer"
            className="h-7 w-auto object-contain"
          />
          <span className="font-display text-2xl font-bold tracking-tight text-[#730170]">
            LoyVici
          </span>
        </button>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#730170] ${
                  isActive
                    ? 'text-[#730170]'
                    : 'text-[#554F5C] hover:text-[#141118]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-0.5 transition-opacity duration-150 ${
                    isActive
                      ? 'bg-[#03B5E5] opacity-100'
                      : 'bg-[#730170] opacity-0 group-hover:opacity-60'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav('contact')}
            className={`hidden shrink-0 whitespace-nowrap rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#730170] md:inline-flex ${
              currentPage === 'contact'
                ? 'bg-[#03B5E5] text-[#141118]'
                : 'bg-[#730170] text-white hover:bg-[#520050]'
            }`}
          >
            Get in Touch
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#141118]/15 text-[#141118] transition-colors hover:bg-[#F2F1F5] focus-visible:outline-2 focus-visible:outline-[#730170] md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#141118]/10 bg-white px-6 py-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`flex min-h-[44px] items-center justify-between rounded-lg px-3 text-left text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#730170]/8 text-[#730170]'
                      : 'text-[#141118] hover:bg-[#F2F1F5]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="text-xs font-semibold text-[#027FA3]">Current</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav('contact')}
              className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-lg bg-[#730170] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
            >
              Get in Touch
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
