import React from 'react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/ui/PageHeader';

/*
 * Site map. The DICT government website template calls it essential and wants a link to it on
 * every page (GWTD v1.6, 3.1.5; accessibility checkpoint MS 2-2): it is in the footer and on
 * access key M. Keep this list in step with the routes in App.tsx and public/sitemap.xml.
 */
const GROUPS: { heading: string; links: { label: string; to: string; detail: string }[] }[] = [
  {
    heading: 'The Municipality',
    links: [
      { label: 'Home', to: '/', detail: 'Latest notices, frontline services and the barangay map' },
      { label: 'About Magallanes', to: '/about', detail: 'Role of the municipality, profile and history' },
      { label: 'Municipal Officials', to: '/officials', detail: 'Mayor, Vice Mayor and Sangguniang Bayan' },
      { label: 'Municipal Offices', to: '/offices', detail: 'Office directory and department heads' },
      { label: 'Barangays', to: '/barangays', detail: 'The eight barangays of Magallanes' },
      { label: 'Tourism', to: '/tourism', detail: 'Places to visit, fiestas and travel notes' },
      { label: 'News and advisories', to: '/news', detail: 'Releases, advisories and the monthly archives' },
    ],
  },
  {
    heading: 'Services',
    links: [
      { label: 'Services', to: '/services', detail: 'Frontline transactions and their requirements' },
      { label: "Citizen's Charter", to: '/citizens-charter', detail: 'Requirements, fees, processing time and office per service' },
      { label: 'Downloadable Forms', to: '/forms', detail: 'Application forms to print and fill in' },
      { label: 'Report a concern', to: '/report', detail: 'Tell the Municipal Hall about a problem in your barangay' },
      { label: 'Contact Us', to: '/contact', detail: 'Phone, email, address and office hours' },
    ],
  },
  {
    heading: 'Transparency',
    links: [
      { label: 'Transparency Seal', to: '/transparency', detail: 'Full disclosure documents, budgets and reports' },
      { label: 'Bids & Awards', to: '/bids', detail: 'Invitations to bid and notices of award' },
      { label: 'Freedom of Information', to: '/foi', detail: 'How to request a public record' },
    ],
  },
  {
    heading: 'Help and policies',
    links: [
      { label: 'Frequently asked questions', to: '/faq', detail: 'Quick answers to common questions' },
      { label: 'Accessibility statement', to: '/accessibility', detail: 'Accessibility features, access keys and how to get help' },
      { label: 'Privacy Policy', to: '/privacy', detail: 'How personal data is processed (RA 10173)' },
      { label: 'Security Policy', to: '/security-policy', detail: 'How this website and your information are protected' },
      { label: 'Intellectual Property Policy', to: '/intellectual-property', detail: 'Copyright, reuse and photo credits' },
      { label: 'Site map', to: '/sitemap', detail: 'This page' },
    ],
  },
];

export function Sitemap() {
  return (
    <>
      <PageHeader image="river-delta-1" eyebrow="Help" title="Site map" description="Every page of this website in one list." />

      <section className="w-full py-14 lg:py-section" aria-label="Pages of this website">
        <div className="container-page grid gap-10 md:grid-cols-2">
          {GROUPS.map((g, gi) => (
            <nav key={g.heading} aria-labelledby={`sitemap-group-${gi}`}>
              <h2 id={`sitemap-group-${gi}`} className="font-display text-xl font-bold text-brand-800">
                {g.heading}
              </h2>
              <span className="mt-3 block h-[3px] w-12 rounded-full bg-brand-400" aria-hidden="true" />
              <ul className="mt-5 space-y-3.5">
                {g.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="font-sans text-[0.9375rem] font-bold text-brand-700 underline-offset-4 hover:underline">
                      {l.label}
                    </Link>
                    <p className="mt-0.5 text-[0.875rem] leading-snug text-ink-muted">{l.detail}</p>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </section>
    </>
  );
}
