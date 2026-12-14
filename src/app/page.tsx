import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroNotebookCell from '@/components/sections/HeroNotebookCell';
import LearningCurveLine from '@/components/sections/LearningCurveLine';
import CohortGallery from '@/components/sections/CohortGallery';
import PressSection from '@/components/sections/PressSection';
import KnowledgePartnerSection from '@/components/sections/KnowledgePartnerSection';
import InstructorsSection from '@/components/sections/InstructorsSection';
import EVENT from '@/config/event';
import { PHASE_1_CURRICULUM, PHASE_2_CURRICULUM } from '@/config/curriculum';

export default function Home() {
  return (
    <>
      <Navbar />

      <main id="main-content" className="w-full">
        {/* HERO SECTION */}
        <header className="hero-section" id="top">
          <div className="wrap">
            <div className="hero-grid">
              <div>
                <span className="status-chip">Invite-only. Eligibility applications are open.</span>
                <h1>Learn AI. Understand machine learning. Build something real.</h1>
                <p className="hero-lead">
                  A hands-on, beginner-friendly bootcamp by the {EVENT.organizer.name}. You start with Python and finish with a deployed machine learning application.
                </p>
                <div className="flex gap-3.5 flex-wrap">
                  <Link className="btn btn-primary" href="/apply">
                    Apply for your eligibility
                  </Link>
                  <Link className="btn btn-secondary" href="/curriculum">
                    See the curriculum
                  </Link>
                </div>
              </div>

              <div>
                <HeroNotebookCell />
              </div>
            </div>

            {/* Facts row */}
            <div className="facts-row">
              <div className="facts-item">
                <span className="facts-value">Two phases</span>
                <span className="facts-caption">Phase 1 online · Phase 2 in person</span>
              </div>
              <div className="facts-item">
                <span className="facts-value">Phase 1: 3 sessions</span>
                <span className="facts-caption">3 hours each · 8:00 – 11:00 PM</span>
              </div>
              <div className="facts-item">
                <span className="facts-value">Colab &amp; Kaggle</span>
                <span className="facts-caption">Beginner-friendly · Online platform</span>
              </div>
              <div className="facts-item">
                <span className="facts-value">11 – 18 Dec 2026</span>
                <span className="facts-caption">Phase 1 dates · Phase 2 coming soon</span>
              </div>
            </div>

            {/* Cohort 2026 Participants Announcement Banner */}
            <div
              className="mt-8 bg-surface border border-accent/35 rounded-card p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition-colors hover:border-accent/60"
              style={{
                backgroundImage:
                  'linear-gradient(90deg, rgba(249, 163, 24, 0.08) 0%, rgba(20, 23, 32, 0.4) 55%, rgba(20, 23, 32, 0) 100%)',
                boxShadow: 'inset 0 1px 0 0 rgba(249, 163, 24, 0.16)',
              }}
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-[8px] overflow-hidden border border-line shrink-0 bg-[#090A0F]">
                  <Image
                    src="/participants/announcement-cover.webp"
                    alt="IEEE CS AI/ML Bootcamp 2026 Participants Announcement"
                    fill
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <span className="inline-block font-mono text-[11px] text-accent mb-1">
                    PROUDLY ANNOUNCING · COHORT 2026
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-text !mb-1">
                    Meet our 48 selected participants
                  </h2>
                  <p className="text-muted text-sm leading-snug">
                    Search the official 2026 roster, view all announcement posters, and download your Cohort 2026 seat card.
                  </p>
                </div>
              </div>
              <Link
                href="/participants"
                className="btn btn-primary text-sm !py-2.5 !px-5 whitespace-nowrap w-full sm:w-auto shrink-0"
              >
                View participants list →
              </Link>
            </div>
          </div>
        </header>

        {/* JOURNEY SECTION */}
        <section id="journey" aria-labelledby="journey-heading">
          <div className="wrap">
            <h2 id="journey-heading">Five steps from first line of code to live app</h2>
            <p className="lead">
              Every session is hands-on. You write code, work with datasets, and finish with a project you can show.
            </p>

            <LearningCurveLine />

            <ol className="steps-list p-0 m-0">
              <li className="step-card">
                <span className="step-in">In [1]</span>
                <h3>Foundations</h3>
                <p>AI/ML landscape, core model concepts, and Python refresher.</p>
              </li>
              <li className="step-card">
                <span className="step-in">In [2]</span>
                <h3>Data analysis</h3>
                <p>Kaggle datasets, exploratory analysis, and cleaning messy data.</p>
              </li>
              <li className="step-card">
                <span className="step-in">In [3]</span>
                <h3>Pretrained models</h3>
                <p>Running pretrained models on text, image, audio, and video.</p>
              </li>
              <li className="step-card">
                <span className="step-in">In [4]</span>
                <h3>Applied mini-projects</h3>
                <p>Framing real problems and building projects live with AI help.</p>
              </li>
              <li className="step-card">
                <span className="step-in">In [5]</span>
                <h3>Phase 2 practice</h3>
                <p>In-person practical sessions — curriculum coming soon.</p>
              </li>
            </ol>
          </div>
        </section>

        {/* SELECTION SECTION */}
        <section id="selection" aria-labelledby="selection-heading">
          <div className="wrap">
            <h2 id="selection-heading">How you get a seat</h2>
            <p className="lead">
              Seats are limited, so we review every application together once the application window closes.
            </p>

            <ol className="steps-list p-0 m-0">
              <li className="step-card">
                <span className="step-in">In [1]</span>
                <h3>Apply</h3>
                <p>Fill in the short eligibility form. It takes about 10 minutes.</p>
              </li>
              <li className="step-card">
                <span className="step-in">In [2]</span>
                <h3>Review</h3>
                <p>We review your programming basics, career thinking and goals.</p>
              </li>
              <li className="step-card">
                <span className="step-in">In [3]</span>
                <h3>Invitation</h3>
                <p>Selected applicants receive an invitation with dates and fee details.</p>
              </li>
              <li className="step-card">
                <span className="step-in">In [4]</span>
                <h3>Confirm</h3>
                <p>Accept your invitation to confirm your seat.</p>
              </li>
            </ol>

            <p className="mt-8 text-muted text-[15px]">
              Submitting the form does not guarantee a seat.
            </p>
          </div>
        </section>

        {/* CURRICULUM SNAPSHOT SECTION */}
        <section id="curriculum" aria-labelledby="curriculum-heading">
          <div className="wrap">
            <h2 id="curriculum-heading">Two phases: Online foundations &amp; in-person practice</h2>
            <p className="lead">
              Phase 1 covers the foundations of applied AI and machine learning online via Google Colab and Kaggle. Phase 2 continues in person — curriculum coming soon.
            </p>

            <div className="curriculum-phase">
              <div className="phase-heading flex-wrap">
                <h3 className="text-xl">{PHASE_1_CURRICULUM.title}</h3>
                <span className="phase-meta">
                  {PHASE_1_CURRICULUM.platform} · {PHASE_1_CURRICULUM.schedule}
                </span>
              </div>
              <div className="session-grid">
                {PHASE_1_CURRICULUM.sessions.map((sess) => (
                  <article key={sess.tag} className="session-card">
                    <span className="session-tag">
                      {sess.tag} · {sess.shortDate}
                    </span>
                    <h3>{sess.title}</h3>
                    <p>{sess.summary}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="curriculum-phase">
              <div className="phase-heading flex-wrap">
                <h3 className="text-xl">{PHASE_2_CURRICULUM.title}</h3>
                <span className="phase-meta">
                  {PHASE_2_CURRICULUM.mode} · {PHASE_2_CURRICULUM.status}
                </span>
              </div>
              <div className="session-card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="session-tag">Coming Soon</span>
                  <h3>Phase 2 curriculum coming soon</h3>
                  <p className="max-w-[60ch]">{PHASE_2_CURRICULUM.description}</p>
                </div>
              </div>
            </div>

            <p className="text-muted text-[15px] mb-6">
              Phase 1 platform &amp; focus: Google Colab, Kaggle, Python, Exploratory Data Analysis, and Pretrained AI Models (Text, Image, Audio &amp; Video).
            </p>

            <div>
              <Link className="btn btn-secondary text-sm !py-2.5 !px-5" href="/curriculum">
                See full Phase 1 schedule →
              </Link>
            </div>
          </div>
        </section>

        {/* INSTRUCTORS SECTION */}
        <InstructorsSection />

        {/* WHERE WE STARTED: BOOTCAMP 2025 */}
        <section id="past" aria-labelledby="past-heading">
          <div className="wrap">
            <h2 id="past-heading">Where we started: Bootcamp 2025</h2>
            <p className="lead">
              Our first AI/ML bootcamp introduced the fundamentals to undergraduate students. The 2026 program goes deeper and ends with a deployed project.
            </p>

            <div className="stats-numbers mb-10">
              <div className="stats-number-item">
                <strong>{EVENT.cohort2025.participants}</strong>
                <span>Participants</span>
              </div>
              <div className="stats-number-item">
                <strong>{EVENT.cohort2025.sessions}</strong>
                <span>Technical sessions</span>
              </div>
              <div className="stats-number-item">
                <strong>{EVENT.cohort2025.members}</strong>
                <span>IEEE CS members</span>
              </div>
            </div>

            <CohortGallery />
          </div>
        </section>

        {/* ACADEMIC & MEDIA RECOGNITION */}
        <PressSection />

        {/* FEES SECTION */}
        <section id="fees" aria-labelledby="fees-heading">
          <div className="wrap">
            <h2 id="fees-heading">Registration fees</h2>
            <p className="lead">
              Fee details and payment instructions are shared with selected applicants by email.
            </p>

            <div className="fees-grid">
              <div className="fee-card">
                <h3>IEEE Members</h3>
                <div className="fee-tba">{EVENT.fees.ieeeMember ?? 'To be announced'}</div>
                <p className="text-muted text-sm">For IEEE and IEEE Computer Society members.</p>
              </div>
              <div className="fee-card">
                <h3>General Members</h3>
                <div className="fee-tba">{EVENT.fees.general ?? 'To be announced'}</div>
                <p className="text-muted text-sm">For all other eligible students.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ORGANIZED BY - SINGLE WHITE PANEL */}
        <section id="organizers" aria-labelledby="organizers-heading">
          <div className="wrap">
            <h2 id="organizers-heading">Organized by</h2>
            <p className="lead">
              Organized by {EVENT.organizer.name}, in collaboration with the IEEE Premier University Student Branch and Premier University.
            </p>

            <div className="organizer-panel">
              <div className="logo-wrap" title="IEEE Computer Society Premier University Student Branch Chapter">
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
          </div>
        </section>

        {/* KNOWLEDGE PARTNER SECTION */}
        <KnowledgePartnerSection />

        {/* FAQ SECTION */}
        <section id="faq" aria-labelledby="faq-heading">
          <div className="wrap">
            <h2 id="faq-heading">Questions</h2>
            <p className="lead">
              Can’t find your answer? Email{' '}
              <a href={`mailto:${EVENT.email}`} className="text-accent hover:underline">
                {EVENT.email}
              </a>
              .
            </p>

            <details>
              <summary>Do I need to know AI or programming already?</summary>
              <p>
                No. It is beginner-friendly and starts with Python. The form asks about your basics only to plan support, not to turn beginners away.
              </p>
            </details>

            <details>
              <summary>Who can apply?</summary>
              <p>
                Undergraduate students interested in AI and machine learning. Applications are reviewed before invitations are sent.
              </p>
            </details>

            <details>
              <summary>How are applicants selected?</summary>
              <p>
                We review your programming basics, career thinking and goals together.
              </p>
            </details>

            <details>
              <summary>What do I need to bring?</summary>
              <p>
                A laptop you can use in every session.
              </p>
            </details>

            <details>
              <summary>When does it start and what does it cost?</summary>
              <p>
                {EVENT.dates?.display
                  ? `${EVENT.dates.display} (online), with Phase 2 in-person dates to be announced soon.`
                  : 'Dates will be announced to invited applicants.'}{' '}
                The registration fee is {EVENT.fees.ieeeMember ?? 'TBA'} for IEEE Members and {EVENT.fees.general ?? 'TBA'} for General Members.
              </p>
            </details>

            <details>
              <summary>Will I get a certificate?</summary>
              <p>
                Certificates are planned for participants who complete the program. Details will be confirmed before the bootcamp starts.
              </p>
            </details>

            <div className="mt-8">
              <Link className="btn btn-secondary text-sm !py-2.5 !px-5" href="/faq">
                All questions →
              </Link>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta" aria-labelledby="final-heading">
          <div className="wrap">
            <h2 id="final-heading">Ready to build your first AI project?</h2>
            <p>Apply for your eligibility and we will get back to you by email.</p>
            <Link className="btn btn-primary" href="/apply">
              Apply for your eligibility
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
