import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionHeading } from '../components/ui/SectionHeading';
import { LGU_CONTACT } from '../data/site';

/*
 * The security and intellectual property policies the DICT government website template requires
 * in the agency footer, alongside the data privacy policy in the standard footer (GWTD v1.6,
 * 3.5). Like the accessibility statement, each states only what this website actually does.
 */
type Section = { title: string; body: React.ReactNode };

function PolicyPage({
  eyebrow,
  title,
  description,
  heading,
  sections,
}: {
  eyebrow: string;
  title: string;
  description: string;
  heading: string;
  sections: Section[];
}) {
  return (
    <>
      <PageHeader image="welcome-mark-1" eyebrow={eyebrow} title={title} description={description} />

      <section className="w-full py-14 lg:py-section" aria-labelledby="policy-title">
        <div className="container-page grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-14">
          <div>
            <div id="policy-title">
              <SectionHeading title={heading} />
            </div>
            <div className="mt-8 space-y-7">
              {sections.map((s) => (
                <div key={s.title}>
                  <h2 className="font-display text-lg font-bold text-brand-800">{s.title}</h2>
                  <div className="mt-2 text-[0.9375rem] leading-relaxed text-ink">{s.body}</div>
                </div>
              ))}
            </div>
          </div>

          <aside className="card p-6 lg:sticky lg:top-24 lg:self-start" aria-labelledby="policy-contact-title">
            <h2 id="policy-contact-title" className="font-display text-lg font-bold text-brand-800">
              Questions about this policy
            </h2>
            <span className="mt-3 block h-[3px] w-12 rounded-full bg-brand-400" aria-hidden="true" />
            <dl className="mt-5 divide-y divide-hairline">
              <div className="py-3">
                <dt className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-ink-muted">Office</dt>
                <dd className="mt-1 text-[0.9375rem] text-ink">Office of the Mayor</dd>
              </div>
              <div className="py-3">
                <dt className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-ink-muted">Email</dt>
                <dd className="mt-1 break-all font-mono text-[0.875rem] text-ink">
                  <a href={`mailto:${LGU_CONTACT.email}`} className="hover:text-brand-700">
                    {LGU_CONTACT.email}
                  </a>
                </dd>
              </div>
              <div className="py-3">
                <dt className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-ink-muted">Phone</dt>
                <dd className="mt-1 text-[0.9375rem] text-ink">
                  <a href={LGU_CONTACT.phoneHref} className="font-semibold tabular-nums hover:text-brand-700">
                    {LGU_CONTACT.phone}
                  </a>
                </dd>
              </div>
            </dl>
            <p className="mt-5 border-t border-hairline pt-4 text-[0.8125rem] leading-relaxed text-ink-muted">
              See also the{' '}
              <Link to="/privacy" className="font-semibold text-brand-700 hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

const a = 'font-semibold text-brand-700 underline-offset-4 hover:underline';

const SECURITY: Section[] = [
  {
    title: 'A secure connection',
    body: 'Every page of this website is served over HTTPS, so what you read and what you send through its forms is encrypted between your device and the website. The website also tells browsers not to show it inside other sites, which guards against pages that try to trick you into clicking on it.',
  },
  {
    title: 'Who can change the website',
    body: 'Only municipal staff with accounts created for them can sign in to the admin portal and post or change content. Nobody can create an account from the website. Passwords are handled by the sign-in service, which stores them in a scrambled (hashed) form; this website never sees or keeps them. A staff session ends by itself after 30 minutes without activity.',
  },
  {
    title: 'What the public can see',
    body: (
      <>
        Visitors can read only what staff have published. Reports sent through{' '}
        <Link to="/report" className={a}>
          Report a concern
        </Link>{' '}
        and the record of conversations with Magi can be read only by signed-in staff, never by the public; the database
        enforces this rule itself, not just the website.
      </>
    ),
  },
  {
    title: 'What we will never ask for',
    body: 'The municipality will never ask for your password, PIN, or bank or card details through this website, by chat, or by email. Do not type them into the Magi chat or any form here. If someone asks for them in the municipality’s name, report it to the Municipal Hall.',
  },
  {
    title: 'Links to other websites',
    body: 'This website links to other government websites and services, such as GOV.PH, the eFOI portal and PhilGEPS. Their security is the responsibility of their own operators.',
  },
  {
    title: 'Reporting a security problem',
    body: `If you find a weakness in this website, email ${LGU_CONTACT.email} with the page and what you saw. Please do not test it in a way that could harm the website or other people’s information.`,
  },
];

const INTELLECTUAL_PROPERTY: Section[] = [
  {
    title: 'Public domain unless otherwise stated',
    body: 'Under the Intellectual Property Code of the Philippines (Republic Act No. 8293, Section 176), no copyright subsists in works of the Government of the Philippines. You may copy, share and quote the text and documents on this website. Prior approval of the municipality is needed to use them for profit.',
  },
  {
    title: 'Photographs from other sources',
    body: 'Some photographs on this website were taken by other people and are used under Creative Commons licences. Each one is credited on the image, with its author and licence; reuse it under that licence, not under this policy.',
  },
  {
    title: 'Maps',
    body: 'The map of the barangays uses map data © OpenStreetMap contributors, available under the Open Database License.',
  },
  {
    title: 'Seals and official marks',
    body: 'The municipal seal of Magallanes, the seal of the Republic of the Philippines and the Transparency Seal identify the government. They may not be used in a way that suggests the municipality endorses a person, product or website.',
  },
  {
    title: 'Links to other websites',
    body: 'Content on websites this site links to belongs to their owners and is governed by their own policies.',
  },
];

export function SecurityPolicy() {
  return (
    <PolicyPage
      eyebrow="Website policies"
      title="Security Policy"
      description="How this website protects itself and the information you send through it."
      heading="How this website is protected"
      sections={SECURITY}
    />
  );
}

export function IntellectualProperty() {
  return (
    <PolicyPage
      eyebrow="Website policies"
      title="Intellectual Property Policy"
      description="Who owns the content of this website, and how you may reuse it."
      heading="Reusing the content of this website"
      sections={INTELLECTUAL_PROPERTY}
    />
  );
}
