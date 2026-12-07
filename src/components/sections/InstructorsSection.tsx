'use client';

import React, { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { INSTRUCTORS_2026, type Instructor } from '@/config/instructors';

export default function InstructorsSection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % INSTRUCTORS_2026.length
    );
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + INSTRUCTORS_2026.length) % INSTRUCTORS_2026.length
    );
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeModal();
      else if (e.key === 'ArrowRight') showNext();
      else if (e.key === 'ArrowLeft') showPrev();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeModal, showNext, showPrev]);

  const activeInstructor: Instructor | null =
    selectedIndex !== null ? INSTRUCTORS_2026[selectedIndex] : null;

  return (
    <section id="instructors" aria-labelledby="instructors-heading">
      <div className="wrap">
        <div className="max-w-[720px] mb-10">
          <span className="status-chip mb-3">Bootcamp 2026 Faculty &amp; Mentors</span>
          <h2 id="instructors-heading">Meet our instructors</h2>
          <p className="lead !mb-0">
            Learn directly from industry practitioners and academic researchers leading Phase 01 online foundations and Phase 02 in-person practical sessions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSTRUCTORS_2026.map((instructor, index) => (
            <article
              key={instructor.id}
              onClick={() => setSelectedIndex(index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedIndex(index);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`View full instructor poster for ${instructor.name} (${instructor.phaseLabel})`}
              className="group cursor-pointer bg-surface border border-line rounded-card overflow-hidden flex flex-col justify-between transition-all duration-150 hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              style={{
                backgroundImage:
                  'linear-gradient(180deg, rgba(255, 255, 255, 0.025) 0%, rgba(255, 255, 255, 0) 100%)',
                boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
              }}
            >
              <div>
                <div className="relative aspect-square w-full overflow-hidden bg-[#090A0F] border-b border-line">
                  <Image
                    src={instructor.posterSrc}
                    alt={instructor.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 bg-[#090A0F]/85 backdrop-blur-sm text-accent font-mono text-[11px] px-2.5 py-1 rounded-chip border border-line">
                    {instructor.phaseCode} · {instructor.mode}
                  </span>
                </div>

                <div className="p-5">
                  <span className="block font-mono text-xs text-accent mb-1.5">
                    {instructor.phaseLabel}
                  </span>
                  <h3 className="text-lg font-bold text-text mb-2 group-hover:text-accent transition-colors">
                    {instructor.name}
                  </h3>
                  <p className="text-sm text-text/90 font-medium leading-snug">
                    {instructor.primaryRole}
                  </p>
                  <p className="text-xs text-muted mt-1 leading-snug">
                    {instructor.secondaryRole}
                  </p>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-line/60 flex items-center justify-between text-xs">
                <span className="font-mono text-muted">Instructor Poster</span>
                <span className="font-mono text-accent group-hover:underline">
                  View full ↗
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Accessible Poster Lightbox */}
      {activeInstructor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Instructor Poster: ${activeInstructor.name}`}
          className="fixed inset-0 z-50 bg-[#090A0F]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative max-w-3xl w-full bg-surface border border-line rounded-card overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-[#090A0F]/60">
              <span className="text-xs font-mono text-accent">
                {activeInstructor.phaseLabel} · {selectedIndex! + 1} of{' '}
                {INSTRUCTORS_2026.length}
              </span>
              <button
                type="button"
                onClick={closeModal}
                className="text-muted hover:text-text p-1 text-sm rounded-md transition-colors"
                aria-label="Close instructor poster"
              >
                ✕ Close
              </button>
            </div>

            <div className="relative aspect-square max-h-[70vh] w-full mx-auto bg-[#090A0F]">
              <Image
                src={activeInstructor.posterSrc}
                alt={activeInstructor.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrev();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#090A0F]/80 hover:bg-[#090A0F] text-text px-3 py-2 rounded-full border border-line transition-colors text-sm"
                aria-label="Previous instructor"
              >
                ←
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNext();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#090A0F]/80 hover:bg-[#090A0F] text-text px-3 py-2 rounded-full border border-line transition-colors text-sm"
                aria-label="Next instructor"
              >
                →
              </button>
            </div>

            <div className="px-5 py-3.5 border-t border-line bg-surface flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-text">
                  {activeInstructor.name}
                </p>
                <p className="text-xs text-muted">
                  {activeInstructor.primaryRole} · {activeInstructor.secondaryRole}
                </p>
              </div>
              <a
                href={activeInstructor.posterSrc}
                download={`ieee-cs-aiml-bootcamp-2026-instructor-${activeInstructor.id}.webp`}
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
