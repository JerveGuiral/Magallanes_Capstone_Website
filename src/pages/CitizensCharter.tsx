import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRightIcon, FileDownIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionHeading } from '../components/ui/SectionHeading';
import { adminService, type ServiceItem } from '../services/adminService';
import { LGU_CONTACT } from '../data/site';

/*
 * Citizen's Charter. The DICT government website template requires a Citizen's Charter link in
 * the top bar and a page with the agency's mandate, its frontline services, their service
 * standards, the steps to avail of them, and an image of the posted charter (GWTD v1.6, 3.1.6).
 * The Ease of Doing Business Act (RA 11032) requires every office to keep one.
 *
 * The services come from the same table staff edit in Admin → Services ("Citizen's Charter &
 * Municipal Services"), so the charter and the services page never disagree.
 */

/** Link to a PDF or photo of the charter posted at the Municipal Hall, once the LGU provides one
 * (upload it in Admin → Transparency and paste its address here). Until then the page says where
 * the printed charter is. */
const POSTED_CHARTER_URL: string | null = null;

/* General steps only: what applies to every frontline service. Each office's own detailed
 * procedure is part of its posted charter. */
const STEPS = [
  { title: 'Prepare the requirements', detail: 'Each service below lists what to bring. Bring originals and photocopies.' },
  { title: 'Go to the office named', detail: `At the Municipal Hall, open ${LGU_CONTACT.officeHours}.` },
  { title: 'Pay the fee, if any', detail: "Fees are paid at the Municipal Treasurer's Office, which issues an official receipt." },
  { title: 'Receive the document or service', detail: 'Within the processing time listed. Ask the office if it takes longer.' },
];

function Field({ label, value }: { label: string; value?: string | null }) {
  return (
    <div>
      <dt className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-ink-muted">{label}</dt>
      <dd className="mt-1 whitespace-pre-line text-[0.875rem] leading-relaxed text-ink">{value?.trim() || 'Ask the office'}</dd>
    </div>
  );
}

export function CitizensCharter() {
  const [services, setServices] = React.useState<ServiceItem[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    let mounted = true;
    adminService.getServices().then(({ data }) => {
      if (mounted) {
        setServices(data || []);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <>
      <PageHeader
        image="municipal-hall-2"
        eyebrow="Citizen's Charter"
        title="Citizen's Charter"
        description="Every frontline service of the Municipality of Magallanes, with what to bring, what it costs, how long it takes, and which office handles it."
      />

      <section className="w-full py-14 lg:py-section" aria-labelledby="charter-intro-title">
        <div className="container-page grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-14">
          <div>
            <div id="charter-intro-title">
              <SectionHeading eyebrow="Mandate" title="What the municipality is here to do" />
            </div>
            <div className="prose-gov mt-7">
              <p>
                As a local government unit under the Local Government Code of 1991 (Republic Act No. 7160), the
                Municipality of Magallanes delivers basic services to its residents, including health, agriculture,
                social welfare, environmental management, and local infrastructure.
              </p>
              <p>
                Under the Ease of Doing Business and Efficient Government Service Delivery Act of 2018 (Republic Act No.
                11032), each office states its frontline services, their requirements, fees and processing time in a
                Citizen&apos;s Charter, so you know what to expect before you go.
              </p>
            </div>

            <h2 className="mt-10 font-display text-xl font-bold text-brand-800">How to avail of a service</h2>
            <ol className="mt-5 space-y-4">
              {STEPS.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 font-sans text-sm font-bold text-brand-700">
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-sans text-[0.9375rem] font-bold text-brand-800">{s.title}</span>
                    <span className="mt-0.5 block text-[0.875rem] leading-relaxed text-ink-muted">{s.detail}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>

          <aside className="card p-6 lg:self-start" aria-labelledby="posted-charter-title">
            <h2 id="posted-charter-title" className="font-display text-lg font-bold text-brand-800">
              The posted charter
            </h2>
            <span className="mt-3 block h-[3px] w-12 rounded-full bg-brand-400" aria-hidden="true" />
            {POSTED_CHARTER_URL ? (
              <a href={POSTED_CHARTER_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 rounded-full">
                <FileDownIcon className="h-4 w-4" aria-hidden="true" />
                Open the Citizen&apos;s Charter
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <p className="mt-5 text-[0.9375rem] leading-relaxed text-ink">
                The full Citizen&apos;s Charter, with each office&apos;s step-by-step procedure, is posted at the Municipal
                Hall in Barangay Poblacion.
              </p>
            )}
            <p className="mt-5 border-t border-hairline pt-4 text-[0.8125rem] leading-relaxed text-ink-muted">
              Was a service slower or costlier than stated here? Tell us through{' '}
              <Link to="/report" className="font-semibold text-brand-700 hover:underline">
                Report a concern
              </Link>{' '}
              or call {LGU_CONTACT.phone}.
            </p>
          </aside>
        </div>
      </section>

      <section className="w-full border-t border-hairline bg-surface-muted py-14 lg:py-section" aria-labelledby="frontline-title">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div id="frontline-title">
              <SectionHeading
                eyebrow="Service standards"
                title="Frontline services"
                description={loading ? undefined : `${services.length} services, as posted by the municipal offices.`}
              />
            </div>
            <Link to="/services" className="btn btn-secondary group bg-white">
              Search the services
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 ease-gov group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-8 space-y-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="skeleton h-28 w-full rounded-xl" />
              ))}
            </div>
          ) : services.length === 0 ? (
            <p className="mt-8 rounded-lg border border-dashed border-hairline bg-white p-10 text-center text-sm text-ink-muted">
              No services posted yet.
            </p>
          ) : (
            <ol className="mt-8 space-y-3">
              {services.map((s, i) => (
                <li key={s.id} className="card grid gap-5 p-5 lg:grid-cols-[1.1fr_1.6fr_0.8fr_0.8fr] lg:gap-6">
                  <div>
                    <p className="font-sans text-[0.75rem] font-bold tabular-nums text-ink-muted">{String(i + 1).padStart(2, '0')}</p>
                    <h3 className="mt-1 font-sans text-[1rem] font-bold leading-snug text-brand-800">{s.name}</h3>
                    {s.office && <p className="mt-1 text-[0.8125rem] leading-snug text-ink-muted">{s.office}</p>}
                  </div>
                  <dl className="contents">
                    <Field label="Requirements" value={s.requirements} />
                    <Field label="Fee" value={s.fee} />
                    <Field label="Processing time" value={s.processing_time} />
                  </dl>
                </li>
              ))}
            </ol>
          )}
        </div>
      </section>
    </>
  );
}
