import React from 'react';
import { ArrowUpRight, Check, Download, X } from 'lucide-react';
import {
  RATE_CARD_SCHEDULE,
  RESOURCE_CATALOG,
} from '../data/loyviciContent';
import { InquiryTrack, ResourceCatalogKey, WorkProject } from '../types';
import { EditorialMotifArtwork } from './BrandVisuals';

interface WorkDetailModalProps {
  project: WorkProject | null;
  onClose: () => void;
  onStartProject: (track: InquiryTrack, contextLabel: string) => void;
}

export const WorkDetailModal: React.FC<WorkDetailModalProps> = ({
  project,
  onClose,
  onStartProject,
}) => {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141118]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#141118]/10 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 w-full overflow-hidden border-b border-[#141118]/10">
          <EditorialMotifArtwork motif={project.motif} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-[#141118] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#730170]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#554F5C]">
            <span className="text-[#730170]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.dimension}</span>
            <span aria-hidden="true">·</span>
            <span>{project.clientType}</span>
          </div>

          <h3
            id="work-modal-title"
            className="mt-2 font-display text-2xl font-bold text-[#141118] sm:text-3xl"
          >
            {project.title}
          </h3>
          <p className="mt-3 text-base leading-relaxed text-[#554F5C]">
            {project.summary}
          </p>

          <div className="mt-6 grid gap-5 border-t border-[#141118]/10 pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#730170]">
                The Challenge
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#141118]">
                {project.challenge}
              </p>
            </div>
            <div>
              <h4 className="text-xs font-semibold tracking-wide text-[#027FA3]">
                The Approach
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#141118]">
                {project.solution}
              </p>
            </div>
          </div>

          <div className="mt-6 rounded-xl bg-[#F2F1F5] p-5">
            <h4 className="text-xs font-semibold tracking-wide text-[#141118]">
              Deliverables & Outcome
            </h4>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-[#141118]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#730170]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 border-t border-[#141118]/10 pt-3 text-sm font-medium text-[#730170]">
              Outcome: {project.outcome}
            </p>
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#141118]/15 px-4 py-2 text-sm font-medium text-[#141118] transition-colors hover:bg-[#F2F1F5]"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onStartProject('quote', `Project inspired by: ${project.title}`);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#730170] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
            >
              <span>Start a similar project</span>
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface RateCardModalProps {
  open: boolean;
  onClose: () => void;
  onRequestQuote: (track: InquiryTrack, contextLabel: string) => void;
}

export const RateCardModal: React.FC<RateCardModalProps> = ({
  open,
  onClose,
  onRequestQuote,
}) => {
  if (!open) return null;

  const handleDownloadRateCard = () => {
    const lines = [
      'LOYVICI — BUSINESS RATE CARD & SERVICE GUIDE',
      'Design, defined.',
      'Human agency and creativity make ideas become tangible.',
      '',
      '============================================================',
      'SERVICE & ENGAGEMENT OVERVIEW',
      '============================================================',
      ...RATE_CARD_SCHEDULE.map(
        (row) =>
          `\n[${row.dimension}] ${row.service}\nScope: ${row.scope}\nTypical Timeline: ${row.timeline}\nEngagement Model: ${row.startingTier}`
      ),
      '',
      '============================================================',
      'CUSTOM PROJECTS ARE QUOTED ACCORDING TO:',
      '- Scope and complexity',
      '- Number of pages or design assets',
      '- Content development requirements',
      '- Editable formats and file specifications',
      '- Delivery timelines and usage rights',
      '',
      'Contact LoyVici via the Get in Touch page to receive a tailored proposal.',
    ].join('\n');

    const blob = new Blob([lines], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'LoyVici-Business-Rate-Card.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141118]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rate-card-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#141118]/10 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#141118]/10 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#730170]">
              Work With Us · Business Rate Card
            </p>
            <h3
              id="rate-card-title"
              className="mt-1 font-display text-2xl font-bold text-[#141118] sm:text-3xl"
            >
              LoyVici Services & Rate Overview
            </h3>
            <p className="mt-1.5 text-sm text-[#554F5C]">
              Clarity on our offerings, typical delivery timelines, and custom project
              scoping across all four LoyVici dimensions.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close rate card"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#141118]/15 text-[#141118] transition-colors hover:bg-[#F2F1F5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#141118]/15 text-xs font-semibold text-[#554F5C]">
                <th className="py-3 pr-4">Dimension</th>
                <th className="py-3 pr-4">Service Offering</th>
                <th className="py-3 pr-4">Scope</th>
                <th className="py-3 pr-4">Timeline</th>
                <th className="py-3">Structure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141118]/10 tabular-nums">
              {RATE_CARD_SCHEDULE.map((row) => (
                <tr key={row.service} className="align-top">
                  <td className="py-3.5 pr-4 font-semibold whitespace-nowrap text-[#730170]">
                    {row.dimension}
                  </td>
                  <td className="py-3.5 pr-4 font-medium text-[#141118]">
                    {row.service}
                  </td>
                  <td className="py-3.5 pr-4 text-[#554F5C]">{row.scope}</td>
                  <td className="py-3.5 pr-4 whitespace-nowrap text-[#141118]">
                    {row.timeline}
                  </td>
                  <td className="py-3.5 text-[#027FA3]">{row.startingTier}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#141118]/10 pt-5">
          <button
            type="button"
            onClick={handleDownloadRateCard}
            className="inline-flex items-center gap-2 rounded-lg border border-[#141118]/20 px-4 py-2 text-sm font-semibold text-[#141118] transition-colors hover:bg-[#F2F1F5]"
          >
            <Download className="h-4 w-4 text-[#730170]" />
            <span>Download Rate Card Summary</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestQuote('quote', 'Rate Card & Project Quote Inquiry');
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#730170] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
          >
            <span>Request a Project Quote</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

interface ResourceBrowserModalProps {
  resourceKey: ResourceCatalogKey | null;
  onClose: () => void;
  onRequestCustom: (track: InquiryTrack, contextLabel: string) => void;
}

export const ResourceBrowserModal: React.FC<ResourceBrowserModalProps> = ({
  resourceKey,
  onClose,
  onRequestCustom,
}) => {
  if (!resourceKey) return null;

  const resource = RESOURCE_CATALOG.find((item) => item.key === resourceKey);
  if (!resource) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141118]/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resource-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#141118]/10 bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#141118]/10 pb-5">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#027FA3]">
              Resource Catalog · {resource.index}
            </p>
            <h3
              id="resource-modal-title"
              className="mt-1 font-display text-2xl font-bold text-[#141118]"
            >
              {resource.title}
            </h3>
            <p className="mt-1.5 text-sm text-[#554F5C]">{resource.description}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close resource preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#141118]/15 text-[#141118] transition-colors hover:bg-[#F2F1F5]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-5">
          <div>
            <h4 className="text-xs font-semibold tracking-wide text-[#730170]">
              Included in this Collection
            </h4>
            <ul className="mt-3 space-y-2.5">
              {resource.includes.map((entry) => (
                <li
                  key={entry}
                  className="flex items-start gap-2.5 text-sm text-[#141118]"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#027FA3]" />
                  <span>{entry}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl bg-[#F2F1F5] p-4">
            <p className="text-xs font-semibold text-[#554F5C]">
              Supported Editable Formats
            </p>
            <p className="mt-1.5 text-sm font-medium text-[#141118]">
              {resource.formats.join(' · ')}
            </p>
            <p className="mt-2 text-xs text-[#554F5C]">{resource.samplePages}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#141118]/10 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#141118]/15 px-4 py-2 text-sm font-medium text-[#141118] transition-colors hover:bg-[#F2F1F5]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestCustom('custom-resource', `Resource Inquiry: ${resource.title}`);
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#730170] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#520050]"
          >
            <span>Request this Resource Pack</span>
            <ArrowUpRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
