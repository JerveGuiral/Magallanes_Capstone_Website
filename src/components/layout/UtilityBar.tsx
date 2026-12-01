import React from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { MinusIcon, PlusIcon, SearchIcon, AccessibilityIcon, ChevronDownIcon, CheckIcon } from 'lucide-react';
import { NAV_LINKS, SITE, type NavItem } from '../../data/site';
import { PhilippineTime } from './PhilippineTime';
import { openSiteSearch, readHighContrast, applyHighContrast } from '../../lib/a11y';

/**
 * The top bar of the DICT government website template (GWTD v1.6, section 3.1.5), and the site's
 * one navigation menu. As in the template, it is a dark (#222222) band with the GOVPH mark linking
 * to the national portal, followed by the site's menu (which carries the template's fixed items:
 * Home, Citizen's Charter, Transparency, Services, Contact Us), Search, and an accessibility menu.
 *
 * Dark grey is the template's own colour for this band and the one exception to the site's
 * light seal palette; everything below the bar keeps it.
 *
 * Desktop (1024px and up): the full menu, and the bar stays pinned to the top while scrolling.
 * Smaller screens: the menu moves to the button in the masthead (which is what stays pinned
 * there), and the bar shows GOVPH, Philippine Standard Time and the accessibility menu.
 * Until the LGU adopts the site (VITE_OFFICIAL_SITE), it also says this is a capstone project.
 */

const MIN_SCALE = 0.9;
const MAX_SCALE = 1.3;
const STEP = 0.1;
/* "_v2": the +/− choice now multiplies a screen-based default (index.css, --base-scale).
 * A size saved under the old key was chosen against the old 100% default and would now
 * stack on top of it (120% × 120%), so old saved sizes are ignored. */
const STORAGE_KEY = 'magallanes_text_scale_v2';

function applyScale(scale: number) {
  document.documentElement.style.setProperty('--text-scale', String(scale));
  try {
    localStorage.setItem(STORAGE_KEY, String(scale));
  } catch {
    // localStorage may be unavailable (private browsing) — scale still applies for this visit
  }
}

/** Closes a popup on a click outside it or on Escape. */
function useDismiss(open: boolean, ref: React.RefObject<HTMLElement>, close: () => void) {
  React.useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, ref, close]);
}

const barItem =
  'relative flex h-12 items-center gap-1 whitespace-nowrap px-2 text-[0.8125rem] font-semibold text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white xl:px-3 xl:text-[0.875rem]';
const activeMark = 'text-white after:absolute after:inset-x-2 after:bottom-0 after:h-[3px] after:bg-brand-400 xl:after:inset-x-3';

/** A menu item with a dropdown (Government). */
function NavGroup({ item }: { item: NavItem }) {
  const [open, setOpen] = React.useState(false);
  const ref = React.useRef<HTMLLIElement>(null);
  const { pathname } = useLocation();
  const close = React.useCallback(() => setOpen(false), []);
  useDismiss(open, ref, close);
  React.useEffect(() => setOpen(false), [pathname]);

  const active = Boolean(item.children?.some((c) => pathname === c.to));
  const menuId = `nav-group-${item.label.toLowerCase().replace(/\W+/g, '-')}`;

  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls={menuId}
        className={`${barItem} ${active || open ? activeMark : ''}`}
      >
        {item.label}
        <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      {open && (
        <ul
          id={menuId}
          className="absolute left-0 top-full z-[55] w-80 animate-scale-in overflow-hidden rounded-b-lg border border-t-0 border-hairline bg-white py-1.5 shadow-raised"
        >
          {item.children?.map((child) => (
            <li key={child.to}>
              <Link
                to={child.to}
                onClick={close}
                className="group block border-l-[3px] border-transparent px-4 py-2.5 transition-colors duration-150 hover:border-brand-500 hover:bg-brand-50"
              >
                <span className="block font-display text-sm font-semibold text-brand-800">{child.label}</span>
                {child.description && <span className="mt-0.5 block text-[0.8125rem] leading-snug text-ink-muted">{child.description}</span>}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}

/** The template's accessibility menu: text size, high contrast, the two skip links, the statement. */
function AccessibilityMenu() {
  const [open, setOpen] = React.useState(false);
  const [contrast, setContrast] = React.useState(false);
  const [scale, setScale] = React.useState(1);
  const ref = React.useRef<HTMLDivElement>(null);
  const close = React.useCallback(() => setOpen(false), []);
  useDismiss(open, ref, close);

  /* Settings saved on this device apply on every page load, whether or not the menu is opened. */
  React.useEffect(() => {
    const savedContrast = readHighContrast();
    setContrast(savedContrast);
    if (savedContrast) applyHighContrast(true);
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY));
      if (saved && saved >= MIN_SCALE && saved <= MAX_SCALE) {
        setScale(saved);
        applyScale(saved);
      }
    } catch {
      // ignore
    }
  }, []);

  const toggleContrast = () => {
    const next = !contrast;
    setContrast(next);
    applyHighContrast(next);
  };

  const adjust = (delta: number) => {
    const next = Math.round(Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale + delta)) * 100) / 100;
    setScale(next);
    applyScale(next);
  };

  const item =
    'flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[0.875rem] font-medium text-ink transition-colors duration-150 hover:bg-brand-50 hover:text-brand-800';
  const stepBtn =
    'grid h-8 w-8 place-items-center rounded-md border border-hairline text-brand-800 transition-colors duration-150 hover:border-brand-400 hover:bg-brand-50 disabled:opacity-35 disabled:hover:bg-transparent';

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="a11y-menu"
        className="flex h-12 items-center gap-1.5 px-2.5 text-[0.8125rem] font-semibold text-white/85 transition-colors duration-150 hover:bg-white/10 hover:text-white"
      >
        <AccessibilityIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
        {/* Spelled out where the bar has room; an icon only beside the full desktop menu at 1024px. */}
        <span className="sr-only sm:not-sr-only lg:sr-only xl:not-sr-only">Accessibility</span>
        <ChevronDownIcon className={`h-3.5 w-3.5 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>

      {open && (
        <div
          id="a11y-menu"
          className="absolute right-0 top-full z-[55] w-72 animate-scale-in overflow-hidden rounded-b-lg border border-t-0 border-hairline bg-white py-1.5 shadow-raised"
        >
          <div className="flex items-center justify-between gap-3 px-4 py-2.5" role="group" aria-label="Text size">
            <span className="text-[0.875rem] font-medium text-ink">Text size</span>
            <span className="flex items-center gap-2">
              <button type="button" onClick={() => adjust(-STEP)} disabled={scale <= MIN_SCALE} className={stepBtn} aria-label="Smaller text">
                <MinusIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="w-11 text-center text-[0.8125rem] font-semibold tabular-nums text-ink-muted" aria-live="polite">
                {Math.round(scale * 100)}%
              </span>
              <button type="button" onClick={() => adjust(STEP)} disabled={scale >= MAX_SCALE} className={stepBtn} aria-label="Larger text">
                <PlusIcon className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </span>
          </div>
          <button type="button" onClick={toggleContrast} aria-pressed={contrast} className={item}>
            High contrast
            <span
              className={`grid h-5 w-5 place-items-center rounded border ${contrast ? 'border-brand-600 bg-brand-600 text-white' : 'border-hairline bg-white'}`}
              aria-hidden="true"
            >
              {contrast && <CheckIcon className="h-3.5 w-3.5" />}
            </span>
          </button>
          <a href="#main" onClick={close} className={item}>
            Skip to main content
          </a>
          <a href="#footer" onClick={close} className={item}>
            Skip to footer
          </a>
          <Link to="/accessibility" onClick={close} className={`${item} border-t border-hairline`}>
            Accessibility statement
          </Link>
        </div>
      )}
    </div>
  );
}

export function UtilityBar() {
  return (
    <div className="gov-topbar relative z-50 w-full bg-[#222222] text-white lg:sticky lg:top-0">
      <div className="container-page flex h-12 items-center justify-between gap-2">
        <nav aria-label="Main" className="flex min-w-0 items-center">
          {/* The GOVPH mark that opens every site built on the national government website
              template: it links back to the government's main portal. */}
          <a
            href="https://www.gov.ph/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-12 shrink-0 items-center pr-3 font-sans text-[0.875rem] font-extrabold tracking-[0.06em] text-white transition-colors duration-150 hover:text-brand-200 xl:pr-4"
          >
            GOVPH
            <span className="sr-only"> — the official portal of the Philippine government (opens in a new tab)</span>
          </a>

          <ul className="hidden items-center lg:flex">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <NavGroup key={item.label} item={item} />
              ) : (
                <li key={item.label}>
                  <NavLink
                    to={item.to as string}
                    end={item.to === '/'}
                    className={({ isActive }) => `${barItem} ${isActive ? activeMark : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>

          <span className="text-[0.75rem] text-white/85 lg:hidden">
            <PhilippineTime variant="bar" />
          </span>
        </nav>

        <div className="flex shrink-0 items-center">
          {!SITE.official && (
            <span className="mr-2 hidden shrink-0 whitespace-nowrap rounded-full border border-white/25 px-2.5 py-0.5 text-[0.6875rem] font-semibold text-white/85 sm:inline lg:hidden">
              Capstone project
            </span>
          )}
          <button type="button" onClick={openSiteSearch} className={`${barItem} hidden lg:flex`}>
            <SearchIcon className="h-4 w-4" aria-hidden="true" />
            <span className="sr-only xl:not-sr-only">Search</span>
          </button>
          <AccessibilityMenu />
        </div>
      </div>
    </div>
  );
}
