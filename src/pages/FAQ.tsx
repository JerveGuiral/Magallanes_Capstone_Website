import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircleIcon } from 'lucide-react';
import { PageHeader } from '../components/ui/PageHeader';
import { SectionHeading } from '../components/ui/SectionHeading';
import { askMagi } from '../lib/askMagi';
import { LGU_CONTACT, EMERGENCY_HOTLINES } from '../data/site';

/*
 * Frequently asked questions. The DICT government website template makes a FAQ page a required
 * element, laid out as a table with three columns: Component, Question, Answer (GWTD v1.6, 3.1.7).
 * Every answer repeats what another page of this site already states, and links to it, so the
 * FAQ never disagrees with the page that owns the information.
 */
type Faq = { component: string; question: string; answer: React.ReactNode };

const a = 'font-semibold text-brand-700 underline-offset-4 hover:underline';

const FAQS: Faq[] = [
  {
    component: 'Office hours',
    question: 'When is the Municipal Hall open?',
    answer: (
      <>
        {LGU_CONTACT.officeHours}. {LGU_CONTACT.officeHoursNote}
      </>
    ),
  },
  {
    component: 'Contact',
    question: 'How do I contact the Municipal Hall?',
    answer: (
      <>
        Call {LGU_CONTACT.phone}, the {LGU_CONTACT.phoneLabel}; email {LGU_CONTACT.email}; or visit the{' '}
        {LGU_CONTACT.address}. See{' '}
        <Link to="/contact" className={a}>
          Contact Us
        </Link>
        .
      </>
    ),
  },
  {
    component: 'Emergencies',
    question: 'Who do I call in an emergency?',
    answer: (
      <>
        {EMERGENCY_HOTLINES.map((h) => `${h.label} (${h.detail}) ${h.number}`).join(', ')}, or {LGU_CONTACT.emergency}.
      </>
    ),
  },
  {
    component: 'Services',
    question: 'What do I need to bring for a service, how much is it, and how long does it take?',
    answer: (
      <>
        Each frontline service lists its requirements, fee, processing time and office in the{' '}
        <Link to="/citizens-charter" className={a}>
          Citizen&apos;s Charter
        </Link>{' '}
        and on the{' '}
        <Link to="/services" className={a}>
          Services
        </Link>{' '}
        page.
      </>
    ),
  },
  {
    component: 'Business permit',
    question: 'How do I apply for a business permit?',
    answer: (
      <>
        Get a clearance from the barangay where the business is located, file the unified application form at the BPLO with
        proof of registration (DTI, SEC or CDA), pay the fees the Treasurer&apos;s Office computes, then pass the sanitary,
        fire and zoning inspection for the release of the mayor&apos;s permit. Details are on the{' '}
        <Link to="/services" className={a}>
          Services
        </Link>{' '}
        page.
      </>
    ),
  },
  {
    component: 'Forms',
    question: 'Where can I get the application forms?',
    answer: (
      <>
        On the{' '}
        <Link to="/forms" className={a}>
          Downloadable Forms
        </Link>{' '}
        page. Forms are free: print one, fill it in, and bring it with the requirements to the office named on it.
      </>
    ),
  },
  {
    component: 'Concerns',
    question: 'How do I report a problem in my barangay, such as a damaged road or a streetlight outage?',
    answer: (
      <>
        Use{' '}
        <Link to="/report" className={a}>
          Report a concern
        </Link>
        . You get a reference number right away; the Public Assistance Desk routes your report to the responsible office.
      </>
    ),
  },
  {
    component: 'Freedom of Information',
    question: 'How do I request a public record?',
    answer: (
      <>
        Check the{' '}
        <Link to="/transparency" className={a}>
          Transparency
        </Link>{' '}
        page first. If the record is not there, file a written request with the FOI Receiving Officer; you are told the
        decision within 15 working days, as provided in Executive Order No. 2, s. 2016. See{' '}
        <Link to="/foi" className={a}>
          Freedom of Information
        </Link>
        .
      </>
    ),
  },
  {
    component: 'Transparency',
    question: 'Where are the budget, financial and procurement reports?',
    answer: (
      <>
        Budgets and reports are on the{' '}
        <Link to="/transparency" className={a}>
          Transparency Seal
        </Link>{' '}
        page; invitations to bid and notices of award are under{' '}
        <Link to="/bids" className={a}>
          Bids &amp; Awards
        </Link>
        .
      </>
    ),
  },
  {
    component: 'Officials',
    question: 'Who are the municipal officials?',
    answer: (
      <>
        The Mayor, the Vice Mayor and the Sangguniang Bayan members are listed on{' '}
        <Link to="/officials" className={a}>
          Municipal Officials
        </Link>
        ; department heads are on{' '}
        <Link to="/offices" className={a}>
          Municipal Offices
        </Link>
        .
      </>
    ),
  },
  {
    component: 'Barangays',
    question: 'What are the barangays of Magallanes?',
    answer: (
      <>
        Eight: Buhang, Caloc-an, Guiasan, Marcos, Poblacion, Santo Niño, Santo Rosario and Taod-oy. See{' '}
        <Link to="/barangays" className={a}>
          Barangays
        </Link>
        .
      </>
    ),
  },
  {
    component: 'Magi',
    question: 'What is Magi?',
    answer: (
      <>
        The municipality&apos;s chat assistant, at the lower right of every page. Ask in English or Bisaya about the
        municipality&apos;s services, offices, officials, news and places; Magi answers in the language you use. For an
        official transaction, go to the office concerned.
      </>
    ),
  },
  {
    component: 'Accessibility',
    question: 'Can I make the text larger or the colours stronger?',
    answer: (
      <>
        Yes. Open Accessibility in the dark bar at the top of every page: it has text size and high contrast. See the{' '}
        <Link to="/accessibility" className={a}>
          accessibility statement
        </Link>{' '}
        for keyboard shortcuts.
      </>
    ),
  },
  {
    component: 'Privacy',
    question: 'What happens to the personal information I send through this website?',
    answer: (
      <>
        It is processed under the Data Privacy Act of 2012 (RA 10173), as explained in the{' '}
        <Link to="/privacy" className={a}>
          Privacy Policy
        </Link>
        .
      </>
    ),
  },
];

export function FAQ() {
  return (
    <>
      <PageHeader
        image="municipal-hall-1"
        eyebrow="Help"
        title="Frequently asked questions"
        description="Quick answers to what residents and visitors ask the Municipal Hall most often."
      />

      <section className="w-full py-14 lg:py-section" aria-labelledby="faq-title">
        <div className="container-page">
          <div id="faq-title">
            <SectionHeading
              title="Questions and answers"
              description="Can't find your question? Ask Magi, or contact the Municipal Hall."
            />
          </div>

          {/* The template's three-column table; on phones each row stacks into a card. */}
          <div className="mt-8 overflow-hidden rounded-xl border border-hairline bg-white shadow-card">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">Frequently asked questions: component, question and answer</caption>
              <thead className="hidden bg-surface-muted md:table-header-group">
                <tr>
                  <th scope="col" className="w-[16%] px-5 py-3 font-sans text-[0.75rem] font-bold uppercase tracking-[0.06em] text-ink-muted">
                    Component
                  </th>
                  <th scope="col" className="w-[30%] px-5 py-3 font-sans text-[0.75rem] font-bold uppercase tracking-[0.06em] text-ink-muted">
                    Question
                  </th>
                  <th scope="col" className="px-5 py-3 font-sans text-[0.75rem] font-bold uppercase tracking-[0.06em] text-ink-muted">
                    Answer
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                {FAQS.map((f) => (
                  <tr key={f.question} className="block px-5 py-4 align-top md:table-row md:p-0">
                    <td className="block font-sans text-[0.6875rem] font-bold uppercase tracking-[0.06em] text-accent-700 md:table-cell md:px-5 md:py-4 md:text-[0.8125rem] md:normal-case md:tracking-normal md:text-ink-muted">
                      {f.component}
                    </td>
                    <th
                      scope="row"
                      className="mt-1 block font-sans text-[0.9375rem] font-bold leading-snug text-brand-800 md:table-cell md:px-5 md:py-4"
                    >
                      {f.question}
                    </th>
                    <td className="mt-2 block text-[0.9375rem] leading-relaxed text-ink md:table-cell md:px-5 md:py-4">{f.answer}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <button type="button" onClick={() => askMagi()} className="btn btn-primary rounded-full">
              <MessageCircleIcon className="h-4 w-4" aria-hidden="true" />
              Ask Magi
            </button>
            <Link to="/contact" className="btn btn-secondary rounded-full">
              Contact the Municipal Hall
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
