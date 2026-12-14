import type { Metadata } from 'next';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import EVENT from '@/config/event';
import registry from '@/data/certificates.json';

export const metadata: Metadata = {
  title: 'Verify a Certificate',
  description:
    'Verify the authenticity of an IEEE CS AI/ML Bootcamp 2026 certificate using its unique Certificate ID.',
  robots: { index: false },
};

interface CertRecord {
  id: string;
  seat: string;
  name: string;
  file: string | null;
}

// Accepts "aiml26 rrv7 dte5", "AIML26RRV7DTE5", etc. and normalizes to AIML26-XXXX-XXXX.
function normalizeId(raw: string): string {
  const compact = raw.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const m = compact.match(/^AIML26([A-Z0-9]{4})([A-Z0-9]{4})$/);
  return m ? `AIML26-${m[1]}-${m[2]}` : raw.trim().toUpperCase();
}

export default async function VerifyPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string | string[] }>;
}) {
  const sp = await searchParams;
  const rawId = Array.isArray(sp.id) ? sp.id[0] : sp.id;
  const queried = rawId?.trim() ? normalizeId(rawId.slice(0, 64)) : null;

  const record: CertRecord | null = queried
    ? ((registry.certificates as CertRecord[]).find((c) => c.id === queried) ?? null)
    : null;

  return (
    <>
      <Navbar />

      <main id="main-content" className="w-full py-16">
        <div className="wrap">
          <div className="max-w-[720px] mb-10">
            <span className="status-chip mb-4">Certificate verification</span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold my-4">Verify a certificate</h1>
            <p className="text-muted text-lg leading-relaxed">
              Enter the Certificate ID printed at the bottom of the certificate to confirm that it was
              issued by the {EVENT.organizer.name}.
            </p>
          </div>

          <form method="get" action="/verify" className="flex flex-col sm:flex-row gap-3 max-w-[640px] mb-10">
            <label htmlFor="cert-id" className="sr-only">
              Certificate ID
            </label>
            <input
              id="cert-id"
              name="id"
              type="text"
              required
              maxLength={64}
              defaultValue={rawId ?? ''}
              placeholder="AIML26-XXXX-XXXX"
              autoComplete="off"
              spellCheck={false}
              className="flex-1 bg-surface border border-line rounded-card px-4 py-3 font-mono text-base text-text focus:outline-none focus:border-accent"
            />
            <button type="submit" className="btn btn-primary">
              Verify
            </button>
          </form>

          {queried && record && (
            <section
              aria-live="polite"
              className="max-w-[640px] bg-surface border border-accent/40 rounded-card p-6 sm:p-8"
            >
              <span className="inline-block font-mono text-xs text-accent mb-3">✓ VALID CERTIFICATE</span>
              <h2 className="text-2xl font-bold !mb-1">{record.name}</h2>
              <p className="text-muted mb-6">Certificate of Participation</p>

              <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 text-sm">
                <div>
                  <dt className="text-muted">Program</dt>
                  <dd className="text-text font-medium">{registry.program}</dd>
                </div>
                <div>
                  <dt className="text-muted">Issue date</dt>
                  <dd className="text-text font-medium">{registry.issueDate}</dd>
                </div>
                <div>
                  <dt className="text-muted">Certificate ID</dt>
                  <dd className="text-text font-mono">{record.id}</dd>
                </div>
                <div>
                  <dt className="text-muted">Issued by</dt>
                  <dd className="text-text font-medium">{EVENT.organizer.chapter}</dd>
                </div>
              </dl>

              {record.file && (
                <a
                  href={`/certificates/${record.file}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary text-sm !py-2.5 !px-5 mt-6 inline-block"
                >
                  View certificate ↗
                </a>
              )}
            </section>
          )}

          {queried && !record && (
            <section
              aria-live="polite"
              className="max-w-[640px] bg-surface border border-line rounded-card p-6 sm:p-8"
            >
              <span className="inline-block font-mono text-xs text-[#ff7a7a] mb-3">✕ NOT FOUND</span>
              <h2 className="text-xl font-bold !mb-2">No certificate matches this ID</h2>
              <p className="text-muted text-sm">
                Check the ID for typos (it looks like <span className="font-mono">AIML26-XXXX-XXXX</span>).
                If you believe this is an error, email{' '}
                <a href={`mailto:${EVENT.email}`} className="text-accent hover:underline">
                  {EVENT.email}
                </a>
                .
              </p>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
