import React, { useState } from 'react';
import { BRAND_ASSETS } from '../data/loyviciContent';

interface LogoImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ResilientBrandImage: React.FC<LogoImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel = 'LoyVici',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center rounded-xl border border-[#141118]/15 bg-[#F2F1F5] px-4 py-3 font-display text-lg font-bold text-[#730170] ${className}`}
      >
        {fallbackLabel}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

interface MotifArtworkProps {
  motif: 'identity' | 'product' | 'research' | 'community';
  className?: string;
}

export const EditorialMotifArtwork: React.FC<MotifArtworkProps> = ({
  motif,
  className = '',
}) => {
  if (motif === 'identity') {
    return (
      <svg
        viewBox="0 0 480 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full w-full ${className}`}
        aria-hidden="true"
      >
        <rect width="480" height="300" fill="#F6F3F8" />
        <path d="M0 150H480" stroke="#730170" strokeOpacity="0.12" strokeWidth="1" />
        <path d="M240 0V300" stroke="#730170" strokeOpacity="0.12" strokeWidth="1" />
        <rect
          x="64"
          y="54"
          width="148"
          height="192"
          rx="12"
          fill="#730170"
        />
        <rect
          x="86"
          y="80"
          width="60"
          height="10"
          rx="5"
          fill="#03B5E5"
        />
        <rect
          x="86"
          y="102"
          width="104"
          height="6"
          rx="3"
          fill="#FFFFFF"
          fillOpacity="0.7"
        />
        <rect
          x="86"
          y="116"
          width="88"
          height="6"
          rx="3"
          fill="#FFFFFF"
          fillOpacity="0.45"
        />
        <circle cx="174" cy="204" r="18" fill="#03B5E5" />
        <polygon points="310,68 408,224 252,224" fill="#03B5E5" fillOpacity="0.18" stroke="#03B5E5" strokeWidth="2.5" />
        <rect
          x="278"
          y="118"
          width="130"
          height="78"
          rx="10"
          fill="#FFFFFF"
          stroke="#141118"
          strokeOpacity="0.12"
        />
        <rect x="296" y="138" width="44" height="8" rx="4" fill="#730170" />
        <rect x="296" y="156" width="92" height="6" rx="3" fill="#141118" fillOpacity="0.2" />
        <rect x="296" y="170" width="70" height="6" rx="3" fill="#141118" fillOpacity="0.15" />
      </svg>
    );
  }

  if (motif === 'product') {
    return (
      <svg
        viewBox="0 0 480 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full w-full ${className}`}
        aria-hidden="true"
      >
        <rect width="480" height="300" fill="#EFF8FB" />
        <rect x="44" y="42" width="392" height="216" rx="14" fill="#FFFFFF" stroke="#03B5E5" strokeOpacity="0.28" />
        <rect x="68" y="68" width="120" height="164" rx="8" fill="#141118" />
        <rect x="84" y="88" width="52" height="8" rx="4" fill="#03B5E5" />
        <rect x="84" y="112" width="88" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.4" />
        <rect x="84" y="128" width="76" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.4" />
        <rect x="84" y="144" width="82" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.4" />
        <rect x="84" y="186" width="88" height="24" rx="6" fill="#730170" />
        <rect x="212" y="68" width="200" height="72" rx="8" fill="#F4FBFD" stroke="#03B5E5" strokeOpacity="0.3" />
        <path d="M232 118L268 94L304 108L348 82L390 96" stroke="#730170" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="268" cy="94" r="4" fill="#03B5E5" />
        <circle cx="348" cy="82" r="4" fill="#03B5E5" />
        <rect x="212" y="156" width="92" height="76" rx="8" fill="#730170" fillOpacity="0.08" />
        <rect x="228" y="176" width="24" height="38" rx="4" fill="#730170" />
        <rect x="260" y="190" width="24" height="24" rx="4" fill="#03B5E5" />
        <rect x="320" y="156" width="92" height="76" rx="8" fill="#03B5E5" fillOpacity="0.1" />
        <polygon points="366,174 394,218 338,218" fill="#03B5E5" />
      </svg>
    );
  }

  if (motif === 'research') {
    return (
      <svg
        viewBox="0 0 480 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`h-full w-full ${className}`}
        aria-hidden="true"
      >
        <rect width="480" height="300" fill="#180D18" />
        <circle cx="165" cy="150" r="88" stroke="#03B5E5" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="165" cy="150" r="54" stroke="#730170" strokeWidth="2.5" />
        <circle cx="165" cy="150" r="14" fill="#03B5E5" />
        <circle cx="236" cy="98" r="10" fill="#730170" />
        <circle cx="114" cy="212" r="8" fill="#03B5E5" />
        <line x1="165" y1="150" x2="236" y2="98" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
        <line x1="165" y1="150" x2="114" y2="212" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1.5" />
        <rect x="278" y="64" width="150" height="172" rx="12" fill="#251526" stroke="#FFFFFF" strokeOpacity="0.14" />
        <rect x="298" y="88" width="68" height="8" rx="4" fill="#03B5E5" />
        <rect x="298" y="114" width="110" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.7" />
        <rect x="298" y="128" width="92" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
        <rect x="298" y="142" width="102" height="6" rx="3" fill="#FFFFFF" fillOpacity="0.45" />
        <rect x="298" y="172" width="110" height="42" rx="8" fill="#730170" />
        <polygon points="353,183 367,205 339,205" fill="#03B5E5" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 480 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full ${className}`}
      aria-hidden="true"
    >
      <rect width="480" height="300" fill="#F4F5F7" />
      <circle cx="136" cy="146" r="56" fill="#730170" fillOpacity="0.12" />
      <circle cx="240" cy="126" r="64" fill="#03B5E5" fillOpacity="0.16" />
      <circle cx="344" cy="156" r="54" fill="#730170" fillOpacity="0.14" />
      <path d="M136 146L240 126L344 156" stroke="#730170" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="136" cy="146" r="16" fill="#730170" />
      <circle cx="240" cy="126" r="20" fill="#03B5E5" />
      <circle cx="344" cy="156" r="16" fill="#730170" />
      <rect x="90" y="218" width="300" height="40" rx="8" fill="#FFFFFF" stroke="#141118" strokeOpacity="0.1" />
      <rect x="110" y="234" width="60" height="8" rx="4" fill="#730170" />
      <rect x="184" y="234" width="84" height="8" rx="4" fill="#03B5E5" />
      <rect x="282" y="234" width="88" height="8" rx="4" fill="#141118" fillOpacity="0.18" />
    </svg>
  );
};

export const DimensionCornerMark: React.FC<{ variant: 'purple' | 'turquoise' }> = ({
  variant,
}) => (
  <div className="flex items-center gap-2" aria-hidden="true">
    <img
      src={BRAND_ASSETS.icon}
      alt=""
      referrerPolicy="no-referrer"
      className="h-7 w-auto object-contain"
    />
    <span
      className={`h-2 w-2 rotate-45 ${
        variant === 'purple' ? 'bg-[#730170]' : 'bg-[#03B5E5]'
      }`}
    />
  </div>
);
