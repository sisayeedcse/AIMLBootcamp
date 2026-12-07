'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import EVENT from '@/config/event';

export default function KnowledgePartnerSection() {
  const [posterOpen, setPosterOpen] = useState(false);
  const partner = EVENT.knowledgePartner;

  const closeModal = useCallback(() => {
    setPosterOpen(false);
  }, []);

  useEffect(() => {
    if (!posterOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [posterOpen, closeModal]);

  return (
    <section id="knowledge-partner" aria-labelledby="knowledge-partner-heading">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-10 lg:gap-12 items-center">
          {/* Left: Official Partner Details & Brand Panel */}
          <div>
            <span className="status-chip mb-4">{partner.role}</span>
            <h2 id="knowledge-partner-heading">
              In partnership with {partner.name}
            </h2>
            <p className="lead !mb-8">
              {partner.name} joins {EVENT.name} as our official {partner.role}.{' '}
              {partner.tagline}
            </p>

            {/* Clean Framed Logo Panel */}
            <div
              className="bg-surface border border-line rounded-card p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-6 transition-colors hover:border-accent/40"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, rgba(255, 255, 255, 0.025) 0%, rgba(255, 255, 255, 0) 100%)',
                boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
              }}
            >
              <div className="bg-[#F8F7F3] rounded-[12px] px-6 py-4 flex items-center justify-center shrink-0 w-full sm:w-[220px] border border-black/10">
                <Image
                  src={partner.logoSrc}
                  alt={`${partner.name} — Official ${partner.role}`}
                  width={636}
                  height={424}
                  className="h-[78px] w-auto object-contain block"
                />
              </div>

              <div className="text-center sm:text-left">
                <span className="inline-block font-mono text-xs text-accent mb-1.5">
                  Official {partner.role}
                </span>
                <h3 className="text-xl font-bold text-text mb-1.5">
                  {partner.name}
                </h3>
                <p className="text-muted text-sm leading-relaxed">
                  Empowering future innovators and supporting the Cohort 2026 learning journey at Premier University.
                </p>
              </div>
            </div>
          </div>

          {/* Right: Official Announcement Poster */}
          <div>
            <div
              role="button"
              tabIndex={0}
              onClick={() => setPosterOpen(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPosterOpen(true);
                }
              }}
              aria-label={`View full Knowledge Partner announcement poster for ${partner.name}`}
              className="cell group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <div className="cell-bar gap-2">
                <span className="truncate">knowledge_partner.poster</span>
                <span className="text-xs font-mono text-accent shrink-0 group-hover:underline">
                  View full ↗
                </span>
              </div>
              <div className="relative aspect-square w-full bg-[#090A0F] overflow-hidden">
                <Image
                  src={partner.posterSrc}
                  alt={`Meet Our Knowledge Partner: ${partner.name} — IEEE CS AI/ML Bootcamp 2026`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible Poster Lightbox */}
      {posterOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Knowledge Partner Announcement: ${partner.name}`}
          className="fixed inset-0 z-50 bg-[#090A0F]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative max-w-3xl w-full bg-surface border border-line rounded-card overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-[#090A0F]/60">
              <span className="text-xs font-mono text-accent">
                {partner.role} · {partner.name}
              </span>
              <button
                type="button"
                onClick={closeModal}
                className="text-muted hover:text-text p-1 text-sm rounded-md transition-colors"
                aria-label="Close announcement poster"
              >
                ✕ Close
              </button>
            </div>

            <div className="relative aspect-square max-h-[70vh] w-full mx-auto bg-[#090A0F]">
              <Image
                src={partner.posterSrc}
                alt={`Meet Our Knowledge Partner: ${partner.name} — IEEE CS AI/ML Bootcamp 2026`}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />
            </div>

            <div className="px-5 py-3.5 border-t border-line bg-surface flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-muted">
                {partner.name} — Official {partner.role} of {EVENT.name}
              </span>
              <a
                href={partner.posterSrc}
                download="ieee-cs-aiml-bootcamp-2026-knowledge-partner-scholars-lab.webp"
                className="text-xs font-medium text-accent hover:underline shrink-0"
              >
                Download poster ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
