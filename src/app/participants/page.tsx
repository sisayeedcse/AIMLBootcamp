import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ParticipantsShowcase from '@/components/sections/ParticipantsShowcase';
import EVENT from '@/config/event';
import { PARTICIPANTS_2026 } from '@/config/participants';

export const metadata: Metadata = {
  title: 'Participants 2026',
  description:
    'Proudly announcing the 48 selected participants of IEEE CS AI/ML Bootcamp 2026. Find your seat, view the official announcement posters, and download your Cohort 2026 seat card.',
  openGraph: {
    title: 'Participants 2026 | IEEE CS AI/ML Bootcamp 2026',
    description:
      'Meet the 48 selected undergraduate builders of IEEE CS AI/ML Bootcamp 2026 by IEEE Computer Society Premier University Student Branch Chapter.',
  },
};

export default function ParticipantsPage() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="w-full">
        {/* ANNOUNCEMENT HERO */}
        <header className="hero-section" id="top">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="status-chip">
                  Proudly Announcing · Cohort 2026
                </span>
                <h1>Meet the participants of Bootcamp 2026.</h1>
                <p className="hero-lead">
                  Aspiring innovators, one learning journey. Congratulations to the{' '}
                  <strong className="text-text font-semibold">
                    {PARTICIPANTS_2026.length} selected undergraduate builders
                  </strong>{' '}
                  joining {EVENT.name}, organized by the {EVENT.organizer.name}.
                </p>

                <div className="flex gap-3.5 flex-wrap">
                  <a className="btn btn-primary" href="#roster">
                    Find your name
                  </a>
                  <a className="btn btn-secondary" href="#posters">
                    Official posters
                  </a>
                </div>
              </div>

              {/* Official Cover Announcement Poster Frame */}
              <div>
                <div className="cell">
                  <div className="cell-bar gap-2">
                    <span className="truncate">cohort_2026.poster</span>
                    <span className="text-xs font-mono text-accent shrink-0">
                      {PARTICIPANTS_2026.length} seats confirmed
                    </span>
                  </div>
                  <div className="relative aspect-square w-full bg-[#090A0F]">
                    <Image
                      src="/participants/announcement-cover.webp"
                      alt="Proudly Announcing IEEE CS AI/ML Bootcamp 2026 Our Participants — Aspiring Innovators, One Learning Journey"
                      fill
                      priority
                      sizes="(max-width: 900px) 100vw, 520px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Cohort Telemetry Row */}
            <div className="facts-row">
              <div className="facts-item">
                <span className="facts-value">
                  {PARTICIPANTS_2026.length} participants
                </span>
                <span className="facts-caption">Official Cohort 2026 roster</span>
              </div>
              <div className="facts-item">
                <span className="facts-value">Phase 1: 3 sessions</span>
                <span className="facts-caption">Dec 11, 14 &amp; 18 · 8:00 – 11:00 PM</span>
              </div>
              <div className="facts-item">
                <span className="facts-value">Colab &amp; Kaggle</span>
                <span className="facts-caption">Online Phase 1 platform</span>
              </div>
              <div className="facts-item">
                <span className="facts-value">Phase 2: Coming soon</span>
                <span className="facts-caption">In-person practical curriculum TBA</span>
              </div>
            </div>
          </div>
        </header>

        {/* INTERACTIVE DIRECTORY + OFFICIAL POSTERS */}
        <ParticipantsShowcase />

        {/* NEXT STEPS FOR SELECTED PARTICIPANTS */}
        <section id="next-steps" aria-labelledby="next-steps-heading">
          <div className="wrap">
            <h2 id="next-steps-heading">Next steps for selected participants</h2>
            <p className="lead">
              Welcome aboard. Here is how to prepare before the first session begins.
            </p>

            <ol className="steps-list">
              <li className="step-card">
                <span className="step-in">In [1]</span>
                <h3>Check your email</h3>
                <p>
                  Watch your inbox for session dates, Phase 1 joining instructions, and updates from{' '}
                  <a
                    href={`mailto:${EVENT.email}`}
                    className="text-accent hover:underline break-all"
                  >
                    {EVENT.email}
                  </a>
                  .
                </p>
              </li>
              <li className="step-card">
                <span className="step-in">In [2]</span>
                <h3>Preview Phase 1 schedule</h3>
                <p>
                  Review the 3 online sessions (Dec 11, 14 &amp; 18, 8:00 – 11:00 PM) on Google Colab and Kaggle. Phase 2 curriculum is coming soon.
                </p>
              </li>
              <li className="step-card">
                <span className="step-in">In [3]</span>
                <h3>Prepare your laptop</h3>
                <p>
                  Make sure you have a laptop ready for every session — every class is hands-on with live datasets and notebooks.
                </p>
              </li>
            </ol>

            <div className="mt-8 flex gap-3.5 flex-wrap">
              <Link className="btn btn-secondary text-sm !py-2.5 !px-5" href="/curriculum">
                Explore the full syllabus →
              </Link>
              <Link className="btn btn-secondary text-sm !py-2.5 !px-5" href="/faq">
                Read participant FAQ →
              </Link>
            </div>
          </div>
        </section>

        {/* ORGANIZED BY PANEL */}
        <section aria-labelledby="cohort-organizers-heading">
          <div className="wrap">
            <h2 id="cohort-organizers-heading">Organized by</h2>
            <p className="lead">
              {EVENT.name} is presented by the {EVENT.organizer.name}, in collaboration with the IEEE Premier University Student Branch and Premier University.
            </p>

            <div className="organizer-panel">
              <div
                className="logo-wrap"
                title="IEEE Computer Society Premier University Student Branch Chapter"
              >
                <Image
                  src="/logos/ieee-cs-pusbc.png"
                  alt="IEEE Computer Society Premier University Student Branch Chapter"
                  className="logo-img"
                  width={240}
                  height={56}
                />
              </div>

              <div className="panel-divider" aria-hidden="true" />

              <div className="logo-wrap" title="IEEE Premier University Student Branch">
                <Image
                  src="/logos/ieee-pusb.png"
                  alt="IEEE Premier University Student Branch"
                  className="logo-img"
                  width={240}
                  height={56}
                />
              </div>

              <div className="panel-divider" aria-hidden="true" />

              <div className="logo-wrap" title="Premier University">
                <Image
                  src="/logos/premier-university.png"
                  alt="Premier University"
                  className="logo-img"
                  width={240}
                  height={56}
                />
              </div>
            </div>

            {/* Knowledge Partner Strip */}
            <div className="mt-8 bg-surface border border-line rounded-card p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-6">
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
                  <h3 className="text-lg font-bold text-text mb-0.5">
                    {EVENT.knowledgePartner.name}
                  </h3>
                  <p className="text-muted text-sm">
                    {EVENT.knowledgePartner.tagline}
                  </p>
                </div>
              </div>
              <Link
                href="/#knowledge-partner"
                className="btn btn-secondary text-xs !py-2 !px-4 whitespace-nowrap shrink-0"
              >
                View announcement →
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
