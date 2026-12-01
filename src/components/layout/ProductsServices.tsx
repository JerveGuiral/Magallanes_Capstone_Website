import { Link, useLocation } from 'react-router-dom';
import {
  ArrowRightIcon,
  BriefcaseIcon,
  FileTextIcon,
  ScrollTextIcon,
  HeartPulseIcon,
  FileDownIcon,
  ClipboardListIcon,
  type LucideIcon,
} from 'lucide-react';

/**
 * Products and Services, on every content page. The DICT government website template asks for a
 * Products and Services section in the content area of all pages, each with an icon and a short
 * description (GWTD v1.6, 3.1.5). For a municipality these are its frontline services.
 *
 * Left off the pages that already are the services in full: the homepage ("Frontline services"),
 * Services and the Citizen's Charter.
 */
type Item = { to: string; label: string; hint: string; Icon: LucideIcon; tone: 'blue' | 'gold' | 'red' | 'green' };

const ITEMS: Item[] = [
  { to: '/services', label: 'Business permits', hint: 'New and renewal', Icon: BriefcaseIcon, tone: 'blue' },
  { to: '/services', label: 'Clearance & cedula', hint: 'Barangay clearance, community tax', Icon: FileTextIcon, tone: 'gold' },
  { to: '/services', label: 'Civil registry', hint: 'Birth, marriage, death', Icon: ScrollTextIcon, tone: 'red' },
  { to: '/services', label: 'Health services', hint: 'Health card, sanitary permit', Icon: HeartPulseIcon, tone: 'green' },
  { to: '/forms', label: 'Downloadable forms', hint: 'Print and fill in before you go', Icon: FileDownIcon, tone: 'gold' },
  { to: '/citizens-charter', label: "Citizen's Charter", hint: 'Requirements, fees, processing time', Icon: ClipboardListIcon, tone: 'blue' },
];

const HIDDEN_ON = new Set(['/', '/services', '/citizens-charter']);

export function ProductsServices() {
  const { pathname } = useLocation();
  if (HIDDEN_ON.has(pathname)) return null;

  return (
    <section className="w-full border-t border-hairline bg-white py-12 lg:py-14" aria-labelledby="products-services-title">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="flex items-center gap-2.5 font-sans text-eyebrow uppercase text-accent-700">
              <span className="h-[3px] w-7 rounded-full bg-brand-400" aria-hidden="true" />
              Municipal services
            </p>
            <h2 id="products-services-title" className="mt-2 font-display text-2xl font-bold text-brand-800">
              Products and services
            </h2>
          </div>
          <Link to="/services" className="group inline-flex items-center gap-1.5 text-[0.9375rem] font-semibold text-brand-700 hover:underline hover:underline-offset-4">
            All services
            <ArrowRightIcon className="h-4 w-4 transition-transform duration-150 ease-gov group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-6 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-6">
          {ITEMS.map(({ to, label, hint, Icon, tone }) => (
            <li key={label}>
              <Link
                to={to}
                className="group flex h-full items-center gap-3 rounded-xl border border-hairline bg-white p-3.5 transition-colors duration-150 hover:border-brand-300 hover:bg-brand-50 xl:flex-col xl:items-start"
              >
                <span className={`icon-tile tone-${tone}`} aria-hidden="true">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="min-w-0">
                  <span className="block font-sans text-[0.9375rem] font-bold leading-snug text-brand-800">{label}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-muted">{hint}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
