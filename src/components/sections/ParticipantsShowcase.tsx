'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Image from 'next/image';
import {
  PARTICIPANTS_2026,
  ANNOUNCEMENT_POSTERS,
  type Participant,
  type AnnouncementPoster,
} from '@/config/participants';
import EVENT from '@/config/event';

type RangeKey = 'all' | '1-8' | '9-16' | '17-24' | '25-32' | '33-40' | '41-48';

const RANGE_TABS: { key: RangeKey; label: string; min: number; max: number }[] = [
  { key: 'all', label: 'All (48)', min: 1, max: 48 },
  { key: '1-8', label: '01 – 08', min: 1, max: 8 },
  { key: '9-16', label: '09 – 16', min: 9, max: 16 },
  { key: '17-24', label: '17 – 24', min: 17, max: 24 },
  { key: '25-32', label: '25 – 32', min: 25, max: 32 },
  { key: '33-40', label: '33 – 40', min: 33, max: 40 },
  { key: '41-48', label: '41 – 48', min: 41, max: 48 },
];

function drawParticipantCardPng(participant: Participant): string | null {
  if (typeof document === 'undefined') return null;

  const width = 1200;
  const height = 630;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // Base obsidian canvas
  ctx.fillStyle = '#090A0F';
  ctx.fillRect(0, 0, width, height);

  // Subtle top-right amber ambient glow
  const glow = ctx.createRadialGradient(960, 120, 20, 960, 120, 560);
  glow.addColorStop(0, 'rgba(249, 163, 24, 0.16)');
  glow.addColorStop(0.55, 'rgba(249, 163, 24, 0.04)');
  glow.addColorStop(1, 'rgba(9, 10, 15, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Subtle engineering dot matrix
  ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
  for (let x = 32; x < width; x += 32) {
    for (let y = 32; y < height; y += 32) {
      ctx.beginPath();
      ctx.arc(x, y, 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Outer refined frame
  ctx.strokeStyle = '#222634';
  ctx.lineWidth = 2;
  ctx.strokeRect(36, 36, width - 72, height - 72);

  // Top amber accent bar inside frame
  ctx.fillStyle = '#F9A318';
  ctx.fillRect(36, 36, width - 72, 5);

  // Top left status chip
  ctx.fillStyle = 'rgba(249, 163, 24, 0.12)';
  ctx.strokeStyle = 'rgba(249, 163, 24, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(76, 82, 340, 38, 19);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F9A318';
  ctx.font = '600 15px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText('COHORT 2026  ·  SELECTED SEAT', 98, 106);

  // Top right seat badge block
  ctx.fillStyle = '#F9A318';
  ctx.beginPath();
  ctx.roundRect(width - 172, 76, 96, 84, 12);
  ctx.fill();

  ctx.fillStyle = '#000000';
  ctx.font = '600 13px "IBM Plex Mono", ui-monospace, monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SEAT', width - 124, 104);
  ctx.font = '700 38px "Sora", system-ui, sans-serif';
  ctx.fillText(participant.seat, width - 124, 144);
  ctx.textAlign = 'left';

  // Program label
  ctx.fillStyle = '#9EABB8';
  ctx.font = '500 18px "IBM Plex Sans", system-ui, sans-serif';
  ctx.fillText('IEEE CS AI/ML BOOTCAMP 2026', 76, 192);

  // Participant name (auto-scale if long)
  ctx.fillStyle = '#F8F9FA';
  const maxNameWidth = width - 160;
  let fontSize = 54;
  ctx.font = `700 ${fontSize}px "Sora", system-ui, sans-serif`;
  while (ctx.measureText(participant.name).width > maxNameWidth && fontSize > 30) {
    fontSize -= 2;
    ctx.font = `700 ${fontSize}px "Sora", system-ui, sans-serif`;
  }
  ctx.fillText(participant.name, 76, 268);

  // Amber rule under name
  ctx.fillStyle = '#F9A318';
  ctx.fillRect(76, 298, 120, 4);

  // Tagline & journey line
  ctx.fillStyle = '#F8F9FA';
  ctx.font = '600 22px "Sora", system-ui, sans-serif';
  ctx.fillText('Learn. Build. Innovate.', 76, 358);

  ctx.fillStyle = '#9EABB8';
  ctx.font = '400 18px "IBM Plex Sans", system-ui, sans-serif';
  ctx.fillText(
    'Selected among 48 undergraduate builders — from Python foundations to a deployed ML app.',
    76,
    396
  );

  // Notebook-style telemetry line
  ctx.fillStyle = '#141720';
  ctx.strokeStyle = '#222634';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(76, 434, width - 152, 54, 10);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = '#F9A318';
  ctx.font = '500 15px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText(`In [${participant.seat}]:`, 98, 466);
  ctx.fillStyle = '#E5E7EB';
  ctx.fillText('bootcamp.enroll(cohort="2026", status="CONFIRMED")  # Phase 1: Dec 11–18 · Online', 186, 466);

  // Footer divider and organizer credit
  ctx.strokeStyle = '#222634';
  ctx.beginPath();
  ctx.moveTo(76, 526);
  ctx.lineTo(width - 76, 526);
  ctx.stroke();

  ctx.fillStyle = '#9EABB8';
  ctx.font = '500 15px "IBM Plex Sans", system-ui, sans-serif';
  ctx.fillText(EVENT.organizer.name, 76, 560);

  ctx.fillStyle = '#F9A318';
  ctx.textAlign = 'right';
  ctx.font = '500 15px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText('aimlbootcamp2026.vercel.app', width - 76, 560);
  ctx.textAlign = 'left';

  return canvas.toDataURL('image/png');
}

export default function ParticipantsShowcase() {
  const [query, setQuery] = useState('');
  const [activeRange, setActiveRange] = useState<RangeKey>('all');
  const [selectedParticipant, setSelectedParticipant] = useState<Participant | null>(null);
  const [selectedPosterIndex, setSelectedPosterIndex] = useState<number | null>(null);
  const [copiedId, setCopiedId] = useState<number | null>(null);

  // Support deep-link ?seat=01 to spotlight a specific participant
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const seatParam = params.get('seat');
    if (!seatParam) return;
    const num = parseInt(seatParam, 10);
    const match = PARTICIPANTS_2026.find((p) => p.id === num || p.seat === seatParam);
    if (match) {
      const timer = setTimeout(() => {
        setSelectedParticipant(match);
      }, 0);
      return () => clearTimeout(timer);
    }
  }, []);

  const filteredParticipants = useMemo(() => {
    const q = query.trim().toLowerCase();
    const tab = RANGE_TABS.find((t) => t.key === activeRange) ?? RANGE_TABS[0];

    return PARTICIPANTS_2026.filter((p) => {
      const inRange = q ? true : p.id >= tab.min && p.id <= tab.max;
      if (!inRange) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.seat.includes(q) ||
        String(p.id) === q ||
        `#${p.seat}`.includes(q)
      );
    });
  }, [query, activeRange]);

  const closeParticipantModal = useCallback(() => {
    setSelectedParticipant(null);
    setCopiedId(null);
  }, []);

  const closePosterModal = useCallback(() => {
    setSelectedPosterIndex(null);
  }, []);

  const showNextParticipant = useCallback(() => {
    setSelectedParticipant((curr) => {
      if (!curr) return null;
      const idx = PARTICIPANTS_2026.findIndex((p) => p.id === curr.id);
      return PARTICIPANTS_2026[(idx + 1) % PARTICIPANTS_2026.length];
    });
    setCopiedId(null);
  }, []);

  const showPrevParticipant = useCallback(() => {
    setSelectedParticipant((curr) => {
      if (!curr) return null;
      const idx = PARTICIPANTS_2026.findIndex((p) => p.id === curr.id);
      return PARTICIPANTS_2026[(idx - 1 + PARTICIPANTS_2026.length) % PARTICIPANTS_2026.length];
    });
    setCopiedId(null);
  }, []);

  const showNextPoster = useCallback(() => {
    setSelectedPosterIndex((prev) =>
      prev === null ? null : (prev + 1) % ANNOUNCEMENT_POSTERS.length
    );
  }, []);

  const showPrevPoster = useCallback(() => {
    setSelectedPosterIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + ANNOUNCEMENT_POSTERS.length) % ANNOUNCEMENT_POSTERS.length
    );
  }, []);

  // Keyboard navigation & scroll lock for modals
  useEffect(() => {
    if (!selectedParticipant && selectedPosterIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (selectedParticipant) closeParticipantModal();
        if (selectedPosterIndex !== null) closePosterModal();
      } else if (e.key === 'ArrowRight') {
        if (selectedParticipant) showNextParticipant();
        else if (selectedPosterIndex !== null) showNextPoster();
      } else if (e.key === 'ArrowLeft') {
        if (selectedParticipant) showPrevParticipant();
        else if (selectedPosterIndex !== null) showPrevPoster();
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [
    selectedParticipant,
    selectedPosterIndex,
    closeParticipantModal,
    closePosterModal,
    showNextParticipant,
    showPrevParticipant,
    showNextPoster,
    showPrevPoster,
  ]);

  const handleDownloadCard = (participant: Participant) => {
    const dataUrl = drawParticipantCardPng(participant);
    if (!dataUrl) return;
    const link = document.createElement('a');
    const slug = participant.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    link.download = `bootcamp-2026-seat-${participant.seat}-${slug}.png`;
    link.href = dataUrl;
    link.click();
  };

  const handleCopyLink = async (participant: Participant) => {
    try {
      const url = `${window.location.origin}/participants?seat=${participant.seat}`;
      await navigator.clipboard.writeText(url);
      setCopiedId(participant.id);
      setTimeout(() => setCopiedId(null), 2400);
    } catch {
      // Clipboard fallback omitted safely
    }
  };

  const openPosterForParticipant = (participant: Participant) => {
    const idx = ANNOUNCEMENT_POSTERS.findIndex((p) => p.id === participant.posterId);
    setSelectedParticipant(null);
    if (idx !== -1) {
      setSelectedPosterIndex(idx);
    }
  };

  const activePoster: AnnouncementPoster | null =
    selectedPosterIndex !== null ? ANNOUNCEMENT_POSTERS[selectedPosterIndex] : null;

  return (
    <>
      {/* INTERACTIVE COHORT DIRECTORY */}
      <section id="roster" aria-labelledby="roster-heading">
        <div className="wrap">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div className="max-w-[640px]">
              <span className="status-chip mb-3">Official Cohort Roster</span>
              <h2 id="roster-heading" className="mb-2">
                Find your seat in Cohort 2026
              </h2>
              <p className="text-muted text-base leading-relaxed">
                Search by name or seat number, or select any participant card to view and download their personalized Cohort 2026 seat card.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full md:w-[340px]">
              <label htmlFor="participant-search" className="sr-only">
                Search participants by name or seat number
              </label>
              <div className="relative">
                <input
                  id="participant-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search name or seat (e.g. 01, Tahseen)..."
                  className="w-full bg-surface border border-line rounded-card px-4 py-3 pr-10 text-sm text-text placeholder:text-muted/70 focus:outline-none focus:border-accent transition-colors"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-text text-sm px-1"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Range Filter Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div
              className="flex items-center gap-2 flex-wrap"
              role="tablist"
              aria-label="Filter participants by seat range"
            >
              {RANGE_TABS.map((tab) => {
                const isActive = activeRange === tab.key && !query.trim();
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => {
                      setQuery('');
                      setActiveRange(tab.key);
                    }}
                    className={`px-3.5 py-2 text-xs font-mono rounded-chip transition-colors border ${
                      isActive
                        ? 'bg-accent text-accent-ink border-accent font-semibold'
                        : 'bg-surface text-muted border-line hover:text-text hover:border-accent/40'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="text-xs font-mono text-muted">
              Showing <span className="text-text font-semibold">{filteredParticipants.length}</span> of{' '}
              {PARTICIPANTS_2026.length} participants
            </div>
          </div>

          {/* Participant Cards Grid */}
          {filteredParticipants.length > 0 ? (
            <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 list-none p-0 m-0">
              {filteredParticipants.map((participant) => (
                <li key={participant.id}>
                  <button
                    type="button"
                    onClick={() => setSelectedParticipant(participant)}
                    className="group w-full text-left bg-surface border border-line rounded-card p-4 sm:p-5 flex items-center gap-4 transition-all duration-150 hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    style={{
                      backgroundImage:
                        'linear-gradient(180deg, rgba(255, 255, 255, 0.025) 0%, rgba(255, 255, 255, 0) 100%)',
                      boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
                    }}
                  >
                    {/* Seat Badge echoing official announcement graphic */}
                    <span className="shrink-0 w-12 h-12 rounded-[8px] bg-accent/12 border border-accent/35 text-accent font-mono font-semibold text-base flex items-center justify-center transition-colors duration-150 group-hover:bg-accent group-hover:text-accent-ink">
                      {participant.seat}
                    </span>

                    <div className="min-w-0 flex-1">
                      <span className="block font-display font-semibold text-[15px] sm:text-base text-text leading-snug group-hover:text-accent transition-colors break-words">
                        {participant.name}
                      </span>
                      <span className="block text-xs font-mono text-muted mt-1">
                        In [{participant.seat}] · Cohort 2026
                      </span>
                    </div>

                    <span
                      className="shrink-0 text-muted/60 group-hover:text-accent text-sm transition-colors"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </button>
                </li>
              ))}
            </ol>
          ) : (
            <div className="bg-surface border border-line rounded-card p-10 text-center">
              <p className="text-text font-semibold mb-2">
                No participant matched &ldquo;{query}&rdquo;
              </p>
              <p className="text-muted text-sm mb-5">
                Try searching by first name, last name, or a seat number between 01 and 48.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveRange('all');
                }}
                className="btn btn-secondary text-sm !py-2 !px-4"
              >
                Show all 48 participants
              </button>
            </div>
          )}
        </div>
      </section>

      {/* OFFICIAL ANNOUNCEMENT POSTERS GALLERY */}
      <section id="posters" aria-labelledby="posters-heading">
        <div className="wrap">
          <div className="max-w-[700px] mb-10">
            <span className="status-chip mb-3">Official Release Cards</span>
            <h2 id="posters-heading">Announcement posters</h2>
            <p className="text-muted text-base leading-relaxed">
              Browse or download the official announcement slides published by {EVENT.organizer.name}. Click any slide to view it in full resolution.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ANNOUNCEMENT_POSTERS.map((poster, index) => (
              <div
                key={poster.id}
                onClick={() => setSelectedPosterIndex(index)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setSelectedPosterIndex(index);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`View full poster: ${poster.title}`}
                className={`group cursor-pointer bg-surface border border-line rounded-card overflow-hidden transition-all duration-150 hover:border-accent/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  index === 0 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#090A0F]">
                  <Image
                    src={poster.src}
                    alt={poster.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    loading={index === 0 ? 'eager' : 'lazy'}
                  />
                  <span className="absolute top-3 left-3 bg-[#090A0F]/85 backdrop-blur-sm text-accent font-mono text-[11px] px-2.5 py-1 rounded-chip border border-line">
                    {poster.rangeLabel}
                  </span>
                </div>
                <div className="p-4 border-t border-line flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-semibold text-text mb-0.5 group-hover:text-accent transition-colors">
                      {poster.title}
                    </h3>
                    <p className="text-xs text-muted">
                      {poster.startSeat
                        ? `Official roster slide · Seats ${poster.rangeLabel}`
                        : 'Official cover poster · 48 participants'}
                    </p>
                  </div>
                  <span className="text-xs font-mono text-accent shrink-0">View ↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARTICIPANT SPOTLIGHT & SHAREABLE SEAT CARD MODAL */}
      {selectedParticipant && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Cohort 2026 Seat ${selectedParticipant.seat}: ${selectedParticipant.name}`}
          className="fixed inset-0 z-50 bg-[#090A0F]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={closeParticipantModal}
        >
          <div
            className="relative max-w-2xl w-full bg-surface border border-line rounded-card overflow-hidden shadow-2xl my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-line bg-[#090A0F]/60">
              <span className="text-xs font-mono text-accent">
                Official Seat Card · {selectedParticipant.seat} of 48
              </span>
              <button
                type="button"
                onClick={closeParticipantModal}
                className="text-muted hover:text-text text-sm px-2 py-1 rounded-md transition-colors"
                aria-label="Close seat card"
              >
                ✕ Close
              </button>
            </div>

            {/* Visual Shareable Seat Card Preview */}
            <div className="p-5 sm:p-7">
              <div
                className="relative rounded-card border border-line overflow-hidden p-6 sm:p-8"
                style={{
                  backgroundColor: '#090A0F',
                  backgroundImage:
                    'radial-gradient(ellipse 75% 60% at 90% 10%, rgba(249, 163, 24, 0.14), transparent 65%), radial-gradient(circle at 50% 50%, rgba(255, 255, 255, 0.04) 1px, transparent 1px)',
                  backgroundSize: '100% 100%, 24px 24px',
                }}
              >
                {/* Top Amber Accent Strip */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-accent" aria-hidden="true" />

                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <span className="inline-block text-[11px] font-mono text-accent bg-accent/10 border border-accent/35 px-3 py-1 rounded-chip mb-3">
                      COHORT 2026 · SELECTED SEAT
                    </span>
                    <p className="text-xs font-mono text-muted tracking-wide">
                      {EVENT.name.toUpperCase()}
                    </p>
                  </div>

                  <div className="shrink-0 bg-accent text-accent-ink rounded-[10px] px-3.5 py-2 text-center min-w-[66px]">
                    <span className="block text-[10px] font-mono font-semibold leading-none mb-1">
                      SEAT
                    </span>
                    <span className="block font-display font-bold text-2xl leading-none">
                      {selectedParticipant.seat}
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl sm:text-3xl font-bold text-text mb-3 leading-tight">
                  {selectedParticipant.name}
                </h2>
                <div className="w-16 h-1 bg-accent rounded-full mb-5" aria-hidden="true" />

                <p className="text-sm text-text font-medium mb-1">
                  Learn. Build. Innovate.
                </p>
                <p className="text-xs sm:text-sm text-muted leading-relaxed mb-6 max-w-[52ch]">
                  Selected among 48 undergraduate builders for the 2026 cohort — from Python foundations to a deployed machine learning application.
                </p>

                <div className="bg-surface/90 border border-line rounded-[8px] px-3.5 py-2.5 font-mono text-xs overflow-x-auto mb-5">
                  <span className="text-accent">In [{selectedParticipant.seat}]:</span>{' '}
                  <span className="text-text/90">
                    bootcamp.enroll(cohort=&quot;2026&quot;, status=&quot;SELECTED&quot;)
                  </span>
                </div>

                <div className="pt-4 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-[11px] text-muted">
                  <span>{EVENT.organizer.name}</span>
                  <span className="font-mono text-accent">aimlbootcamp2026.vercel.app</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => handleDownloadCard(selectedParticipant)}
                  className="btn btn-primary text-sm !py-2.5 !px-5 flex-1 sm:flex-none"
                >
                  Download seat card (PNG)
                </button>
                <button
                  type="button"
                  onClick={() => handleCopyLink(selectedParticipant)}
                  className="btn btn-secondary text-sm !py-2.5 !px-4"
                >
                  {copiedId === selectedParticipant.id ? '✓ Link copied' : 'Copy share link'}
                </button>
                <button
                  type="button"
                  onClick={() => openPosterForParticipant(selectedParticipant)}
                  className="btn btn-secondary text-sm !py-2.5 !px-4"
                >
                  View roster poster
                </button>
              </div>
            </div>

            {/* Footer Prev / Next Navigation */}
            <div className="flex items-center justify-between px-5 py-3 border-t border-line bg-[#090A0F]/40 text-xs">
              <button
                type="button"
                onClick={showPrevParticipant}
                className="text-muted hover:text-accent transition-colors py-1"
              >
                ← Previous participant
              </button>
              <span className="font-mono text-muted">
                Seat {selectedParticipant.seat} / 48
              </span>
              <button
                type="button"
                onClick={showNextParticipant}
                className="text-muted hover:text-accent transition-colors py-1"
              >
                Next participant →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* OFFICIAL POSTER LIGHTBOX MODAL */}
      {activePoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePoster.title}
          className="fixed inset-0 z-50 bg-[#090A0F]/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
          onClick={closePosterModal}
        >
          <div
            className="relative max-w-3xl w-full bg-surface border border-line rounded-card overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-3 border-b border-line bg-[#090A0F]/60">
              <span className="text-xs font-mono text-accent">
                {activePoster.title} · Slide {selectedPosterIndex! + 1} of{' '}
                {ANNOUNCEMENT_POSTERS.length}
              </span>
              <button
                type="button"
                onClick={closePosterModal}
                className="text-muted hover:text-text p-1 text-sm rounded-md transition-colors"
                aria-label="Close poster viewer"
              >
                ✕ Close
              </button>
            </div>

            {/* Square Poster Display */}
            <div className="relative aspect-square max-h-[70vh] w-full mx-auto bg-[#090A0F]">
              <Image
                src={activePoster.src}
                alt={activePoster.alt}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-contain"
              />

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showPrevPoster();
                }}
                className="absolute left-3 top-1/2 -translate-y-1/2 bg-[#090A0F]/80 hover:bg-[#090A0F] text-text px-3 py-2 rounded-full border border-line transition-colors text-sm"
                aria-label="Previous poster"
              >
                ←
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  showNextPoster();
                }}
                className="absolute right-3 top-1/2 -translate-y-1/2 bg-[#090A0F]/80 hover:bg-[#090A0F] text-text px-3 py-2 rounded-full border border-line transition-colors text-sm"
                aria-label="Next poster"
              >
                →
              </button>
            </div>

            {/* Footer Actions */}
            <div className="px-5 py-3.5 border-t border-line bg-surface flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs text-muted">{activePoster.alt}</span>
              <a
                href={activePoster.src}
                download={`ieee-cs-aiml-bootcamp-2026-${activePoster.id}.webp`}
                className="text-xs font-medium text-accent hover:underline shrink-0"
              >
                Download poster ↓
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
