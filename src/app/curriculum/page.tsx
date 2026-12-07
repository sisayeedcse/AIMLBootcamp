import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EVENT from '@/config/event';
import { PHASE_1_CURRICULUM, PHASE_2_CURRICULUM } from '@/config/curriculum';
import { INSTRUCTORS_2026 } from '@/config/instructors';

export const metadata: Metadata = {
  title: 'Curriculum',
  description:
    'Official Phase 1 online curriculum for IEEE CS AI/ML Bootcamp 2026: 3 three-hour sessions (Dec 11, 14 & 18, 2026) on Google Colab & Kaggle. Phase 2 practical curriculum coming soon.',
};

export default function CurriculumPage() {
  const phase1Instructors = INSTRUCTORS_2026.filter(
    (inst) => inst.phaseCode === 'Phase 01'
  );
  const phase2Instructors = INSTRUCTORS_2026.filter(
    (inst) => inst.phaseCode === 'Phase 02'
  );

  return (
    <>
      <Navbar />

      <main id="main-content" className="w-full py-16">
        <div className="wrap">
          {/* Header */}
          <div className="max-w-[760px] mb-10">
            <span className="status-chip mb-4">{PHASE_1_CURRICULUM.eyebrow}</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold my-4">
              Two phases, hands-on from day one
            </h1>
            <p className="text-muted text-lg leading-relaxed">
              Phase 1 builds your foundations of applied AI and machine learning online through three guided evening sessions on Google Colab and Kaggle. Phase 2 continues in person — detailed curriculum coming soon.
            </p>
          </div>

          {/* Phase 1 Summary Box (mirrors official PDF schedule box) */}
          <div
            className="bg-surface border border-accent/35 rounded-card p-5 sm:p-6 mb-12 grid grid-cols-1 sm:grid-cols-3 gap-5"
            style={{
              backgroundImage:
                'linear-gradient(135deg, rgba(249, 163, 24, 0.08) 0%, rgba(20, 23, 32, 0.2) 60%, transparent 100%)',
              boxShadow: 'inset 0 1px 0 0 rgba(249, 163, 24, 0.16)',
            }}
          >
            <div>
              <span className="block font-mono text-[11px] uppercase tracking-wider text-accent mb-1">
                Schedule
              </span>
              <p className="text-sm sm:text-[15px] font-medium text-text leading-snug">
                {PHASE_1_CURRICULUM.schedule}
              </p>
            </div>
            <div className="sm:border-l sm:border-line sm:pl-5">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-accent mb-1">
                Platform
              </span>
              <p className="text-sm sm:text-[15px] font-medium text-text leading-snug">
                {PHASE_1_CURRICULUM.platform}
              </p>
            </div>
            <div className="sm:border-l sm:border-line sm:pl-5">
              <span className="block font-mono text-[11px] uppercase tracking-wider text-accent mb-1">
                Phase 1 Dates
              </span>
              <p className="text-sm sm:text-[15px] font-medium text-text leading-snug">
                11, 14 &amp; 18 December 2026
              </p>
            </div>
          </div>

          {/* PHASE 1: ONLINE SESSIONS */}
          <div className="mb-16">
            <div className="border-b border-line pb-4 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="text-2xl font-bold mb-1">
                  {PHASE_1_CURRICULUM.title}
                </h2>
                <p className="text-muted text-sm">
                  {PHASE_1_CURRICULUM.platform} · 3 sessions · 8:00 PM – 11:00 PM
                </p>
              </div>
              <span className="font-mono text-xs text-accent">
                {PHASE_1_CURRICULUM.dateRange}
              </span>
            </div>

            {/* Phase 1 Instructor Card */}
            <div className="mb-6 grid grid-cols-1 gap-4">
              {phase1Instructors.map((inst) => (
                <div
                  key={inst.id}
                  className="bg-surface border border-line rounded-card p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="relative w-16 h-16 rounded-[10px] overflow-hidden border border-line shrink-0 bg-[#090A0F]">
                      <Image
                        src={inst.posterSrc}
                        alt={inst.alt}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <span className="block font-mono text-[11px] text-accent mb-0.5">
                        Phase 01 Instructor · {inst.mode}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-text !mb-0.5">
                        {inst.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-muted">
                        {inst.primaryRole} · {inst.secondaryRole}
                      </p>
                    </div>
                  </div>
                  <Link
                    href="/#instructors"
                    className="btn btn-secondary text-xs !py-2 !px-4 whitespace-nowrap shrink-0"
                  >
                    View poster →
                  </Link>
                </div>
              ))}
            </div>

            <div className="space-y-5">
              {PHASE_1_CURRICULUM.sessions.map((sess, idx) => (
                <details
                  key={sess.tag}
                  open={idx === 0}
                  className="bg-surface border border-line rounded-card p-5 sm:p-6 transition-colors hover:border-accent/40"
                  style={{
                    backgroundImage:
                      'linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0) 100%)',
                    boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.04)',
                  }}
                >
                  <summary className="cursor-pointer">
                    <span className="flex flex-col gap-1.5 text-left pr-3">
                      <span className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="font-mono text-xs text-accent font-medium">
                          {sess.tag}
                        </span>
                        <span className="font-mono text-xs text-muted">
                          {sess.date} · {sess.time}
                        </span>
                      </span>
                      <span className="text-lg sm:text-xl font-semibold text-text">
                        {sess.title}
                      </span>
                    </span>
                  </summary>

                  {/* Structured Schedule Breakdown */}
                  <div className="mt-5 pt-5 border-t border-line">
                    {/* Desktop Table Header */}
                    <div
                      className="hidden md:grid grid-cols-[150px_240px_1fr] gap-4 px-4 py-2.5 rounded-t-[8px] bg-[#090A0F]/80 border border-line text-[11px] font-mono uppercase tracking-wider text-muted"
                      aria-hidden="true"
                    >
                      <span>Time</span>
                      <span>Segment</span>
                      <span>Content</span>
                    </div>

                    <div className="border border-line md:border-t-0 rounded-[8px] md:rounded-t-none overflow-hidden divide-y divide-line">
                      {sess.segments.map((row) => (
                        <div
                          key={`${sess.number}-${row.time}`}
                          className={`grid grid-cols-1 md:grid-cols-[150px_240px_1fr] gap-1.5 md:gap-4 px-4 py-3.5 text-sm ${
                            row.isBreak
                              ? 'bg-accent/10 text-accent'
                              : 'bg-[#090A0F]/30 text-text'
                          }`}
                        >
                          <div
                            className={`font-mono text-xs md:text-[13px] shrink-0 ${
                              row.isBreak ? 'text-accent font-medium' : 'text-accent'
                            }`}
                          >
                            {row.time}
                          </div>
                          <div
                            className={`font-semibold leading-snug ${
                              row.isBreak ? 'text-accent italic' : 'text-text'
                            }`}
                          >
                            {row.segment}
                          </div>
                          <div
                            className={`text-sm leading-relaxed ${
                              row.isBreak ? 'text-accent/70' : 'text-muted'
                            }`}
                          >
                            {row.content}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>

          {/* PHASE 2: CURRICULUM COMING SOON */}
          <div className="mb-16">
            <div className="border-b border-line pb-4 mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <h2 className="text-2xl font-bold mb-1">
                  {PHASE_2_CURRICULUM.title}
                </h2>
                <p className="text-muted text-sm">{PHASE_2_CURRICULUM.mode}</p>
              </div>
              <span className="font-mono text-xs text-accent">
                {PHASE_2_CURRICULUM.status}
              </span>
            </div>

            <div
              className="bg-surface border border-line rounded-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, rgba(249, 163, 24, 0.05) 0%, rgba(20, 23, 32, 0.4) 50%, rgba(20, 23, 32, 0) 100%)',
                boxShadow: 'inset 0 1px 0 0 rgba(255, 255, 255, 0.05)',
              }}
            >
              <div className="max-w-[640px]">
                <span className="inline-flex items-center font-mono text-xs text-accent bg-accent/10 border border-accent/35 px-3 py-1 rounded-chip mb-4">
                  Coming Soon
                </span>
                <h3 className="text-xl font-bold text-text mb-2">
                  Phase 2 curriculum coming soon
                </h3>
                <p className="text-muted text-sm sm:text-base leading-relaxed">
                  {PHASE_2_CURRICULUM.description}
                </p>
              </div>
              <div className="shrink-0">
                <Link
                  href="/participants"
                  className="btn btn-secondary text-sm !py-2.5 !px-5 whitespace-nowrap"
                >
                  Meet Cohort 2026 →
                </Link>
              </div>
            </div>

            {/* Phase 2 Instructors Grid */}
            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">
              {phase2Instructors.map((inst) => (
                <div
                  key={inst.id}
                  className="bg-surface border border-line rounded-card p-4 sm:p-5 flex items-center gap-4"
                >
                  <div className="relative w-16 h-16 rounded-[10px] overflow-hidden border border-line shrink-0 bg-[#090A0F]">
                    <Image
                      src={inst.posterSrc}
                      alt={inst.alt}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] text-accent mb-0.5">
                      Phase 02 Instructor · {inst.mode}
                    </span>
                    <h3 className="text-base font-bold text-text !mb-0.5">
                      {inst.name}
                    </h3>
                    <p className="text-xs text-muted leading-snug">
                      {inst.primaryRole} · {inst.secondaryRole}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Knowledge Partner Banner */}
          <div className="mb-14 bg-surface border border-line rounded-card p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
              <div className="bg-[#F8F7F3] rounded-[10px] px-5 py-3 flex items-center justify-center shrink-0 border border-black/10">
                <Image
                  src={EVENT.knowledgePartner.logoSrc}
                  alt={`${EVENT.knowledgePartner.name} — Official ${EVENT.knowledgePartner.role}`}
                  width={636}
                  height={424}
                  className="h-[54px] w-auto object-contain block"
                />
              </div>
              <div>
                <span className="inline-block font-mono text-xs text-accent mb-1">
                  Official {EVENT.knowledgePartner.role}
                </span>
                <h2 className="text-lg sm:text-xl font-bold text-text !mb-1">
                  {EVENT.knowledgePartner.name}
                </h2>
                <p className="text-muted text-sm">
                  {EVENT.knowledgePartner.tagline}
                </p>
              </div>
            </div>
            <Link
              href="/#knowledge-partner"
              className="btn btn-secondary text-xs !py-2 !px-4 whitespace-nowrap shrink-0"
            >
              Partner announcement →
            </Link>
          </div>

          {/* Hands-on Lab Environment Visuals */}
          <div className="mb-14 bg-surface border border-line rounded-card p-6 sm:p-8">
            <div className="max-w-[650px] mb-6">
              <span className="status-chip mb-3">Lab Environment</span>
              <h2 className="text-xl sm:text-2xl font-bold my-2">
                Grounding theory in direct laboratory practice
              </h2>
              <p className="text-muted text-sm leading-relaxed">
                Every session is structured around active execution. Participants work with real datasets, write code in live environments, and receive immediate faculty and mentor guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-surface/50 border border-line rounded-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/gallery/session-3-teaching.webp"
                    alt="Instructor explaining machine learning algorithms during a lab session"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 border-t border-line">
                  <h3 className="text-sm font-semibold text-text mb-1">
                    Whiteboard &amp; Code Walkthroughs
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    Deconstructing core concepts and datasets before building and running practical models live.
                  </p>
                </div>
              </div>

              <div className="bg-surface/50 border border-line rounded-card overflow-hidden">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/gallery/session-1-lab.webp"
                    alt="Students on computer lab workstations at Premier University"
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 border-t border-line">
                  <h3 className="text-sm font-semibold text-text mb-1">
                    Workstation Lab Sessions
                  </h3>
                  <p className="text-xs text-muted leading-relaxed">
                    Working directly with notebooks, Kaggle datasets, and applied AI mini-projects alongside mentors.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Footnote */}
          <p className="text-muted text-sm mb-12">
            Phase 1 sessions run online on Google Colab / Kaggle from 8:00 PM to 11:00 PM. Phase 2 in-person curriculum and venue details will be announced soon.
          </p>

          {/* Final CTA */}
          <div className="final-cta border-t border-line pt-12">
            <h2>Ready to start your AI/ML journey?</h2>
            <p>
              Explore the 48 selected builders of Cohort 2026 or check the application page for details.
            </p>
            <div className="flex items-center justify-center gap-3.5 flex-wrap">
              <Link className="btn btn-primary" href="/participants">
                Meet Cohort 2026
              </Link>
              <Link className="btn btn-secondary" href="/apply">
                Application details
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
