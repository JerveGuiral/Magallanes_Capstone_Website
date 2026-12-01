import React from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { MenuIcon, XIcon, SearchIcon } from 'lucide-react';
import { NAV_LINKS, SITE } from '../../data/site';
import { SiteSearch } from '../search/SiteSearch';
import { SocialLinks } from './SocialLinks';
import { SealImage } from '../ui/Picture';
import { PhilippineTime } from './PhilippineTime';
import { openSiteSearch } from '../../lib/a11y';

/**
 * The masthead of the DICT government website template: the seal, then "Republic of the
 * Philippines", a rule, the province and the municipality (GWTD v1.6, 3.1.5). The navigation
 * menu lives in the dark top bar above it (UtilityBar), so there is one header and one menu.
 *
 *   · Desktop: the masthead scrolls away; the top bar, with the menu, stays pinned.
 *   · Phones and tablets: the masthead scrolls away too, and once it is out of view a slim bar
 *     (seal, name, search, menu) slides in over the top of the page.
 *
 * The slim bar is a fixed overlay, so showing it never changes the height of anything on the
 * page. An earlier pinned masthead that shrank once scrolled did: the browser then shifted the
 * scroll position to compensate, which crossed the threshold back, and the header flickered
 * between its two sizes while scrolling.
 */
export function Header() {
  const [open, setOpen] = React.useState(false);
  const [menuTop, setMenuTop] = React.useState(0);
  const mastheadRef = React.useRef<HTMLElement>(null);
  const barRef = React.useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  /* The slim phone bar shows while the masthead is scrolled out of view above the screen. An
   * IntersectionObserver reports only those crossings, never every scroll frame. */
  const [showBar, setShowBar] = React.useState(false);
  React.useEffect(() => {
    const masthead = mastheadRef.current;
    if (!masthead) return;
    const observer = new IntersectionObserver(([entry]) => {
      setShowBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(masthead);
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => setOpen(false), [pathname]);

  /* The open phone menu covers the page below whichever header is showing — the masthead, or the
   * slim bar once the masthead is scrolled away — and scrolls on its own; the page behind it is
   * locked. */
  React.useEffect(() => {
    if (!open) return;
    const place = () => {
      const bar = barRef.current?.getBoundingClientRect();
      const masthead = mastheadRef.current?.getBoundingClientRect();
      const barShowing = bar && bar.bottom > 0 && bar.top >= 0;
      setMenuTop(Math.max(0, (barShowing ? bar.bottom : masthead?.bottom) ?? 0));
    };
    place();
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('resize', place);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('resize', place);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  /* The full desktop menu is in the top bar from 1024px; close the phone menu if the window grows. */
  React.useEffect(() => {
    const wide = window.matchMedia('(min-width: 1024px)');
    const onChange = () => wide.matches && setOpen(false);
    wide.addEventListener('change', onChange);
    return () => wide.removeEventListener('change', onChange);
  }, []);

  return (
    <>
      <header ref={mastheadRef} className="w-full border-b border-hairline bg-white">
        <div className="container-page flex items-center justify-between gap-6 py-4">
          <NavLink to="/" className="flex items-center gap-2.5 sm:gap-3.5" aria-label="Municipality of Magallanes — home">
            {/* The template caps the logo at 100px tall; this one is 80px on desktop. */}
            <SealImage
              alt="Municipal seal of Magallanes, Agusan del Norte"
              priority
              className="h-12 w-12 shrink-0 object-contain sm:h-14 sm:w-14 lg:h-20 lg:w-20"
            />
            {/* The masthead lines of the government website template, in its order and type:
                "Republic of the Philippines" (14pt), a rule, the department, here the province
                (12pt), and the agency name (24pt), in Trajan (Cinzel stands in). */}
            <span className="leading-tight">
              <span
                className="block font-masthead text-[0.625rem] font-bold uppercase tracking-[0.06em] text-[#222222] min-[360px]:whitespace-nowrap min-[400px]:text-[0.6875rem] sm:text-[0.8125rem] lg:text-[1.1667rem]"
              >
                Republic of the Philippines
              </span>
              <span
                className="my-1 block h-px w-full max-w-[15rem] bg-ink-muted/40 lg:my-1.5"
                aria-hidden="true"
              />
              {/* Dropped on the narrowest phones (under 360px), where the name already takes two lines. */}
              <span className="block whitespace-nowrap font-masthead text-[0.6875rem] font-semibold text-ink-muted max-[359px]:!hidden min-[400px]:text-[0.75rem] sm:text-[0.875rem] lg:text-base">
                Province of Agusan del Norte
              </span>
              <span className="block font-masthead text-[1rem] font-bold leading-tight text-brand-800 min-[360px]:text-[1.125rem] sm:text-[1.375rem] lg:text-[2rem]">
                Municipality of Magallanes
              </span>
            </span>
          </NavLink>

          <div className="flex items-center gap-2 lg:gap-6">
            <div className="hidden flex-col items-end gap-2 lg:flex">
              <PhilippineTime variant="masthead" />
              {!SITE.official && (
                <span className="rounded-full border border-hairline bg-surface-muted px-2.5 py-0.5 text-[0.6875rem] font-semibold text-ink-muted">
                  Capstone project · not yet the official LGU website
                </span>
              )}
            </div>
            {/* One search for the whole site. Its button shows here on phones and tablets; on
                desktop the top bar's Search opens the same window. */}
            <SiteSearch triggerClassName="lg:hidden" />
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-md border border-hairline text-brand-800 transition-colors duration-150 hover:border-brand-400 hover:bg-brand-50 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <XIcon className="h-5 w-5" aria-hidden="true" /> : <MenuIcon className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>

      {/* ---- Slim phone bar, once the masthead is scrolled away ----
          Hidden (and inert, so it cannot be tabbed into or read) until then. */}
      <div
        ref={barRef}
        aria-hidden={!showBar}
        {...(!showBar ? { inert: '' } : {})}
        className={`fixed inset-x-0 top-0 z-40 border-b border-hairline bg-white/95 backdrop-blur transition-transform duration-200 ease-gov motion-reduce:transition-none lg:hidden ${
          /* The shadow only while showing: slid up, it would still cast a faint line along the top edge. */
          showBar ? 'translate-y-0 shadow-card' : '-translate-y-full'
        }`}
      >
        <div className="container-page flex h-14 items-center justify-between gap-3">
          <NavLink to="/" className="flex min-w-0 items-center gap-2.5" aria-label="Municipality of Magallanes — home">
            <SealImage alt="" className="h-9 w-9 shrink-0 object-contain" />
            <span className="truncate font-masthead text-[0.9375rem] font-bold text-brand-800">
              Municipality of Magallanes
            </span>
          </NavLink>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={openSiteSearch}
              className="grid h-10 w-10 place-items-center rounded-md border border-hairline text-ink-muted transition-colors duration-150 hover:border-brand-400 hover:text-brand-600"
              aria-label="Search this website"
            >
              <SearchIcon className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-md border border-hairline text-brand-800 transition-colors duration-150 hover:border-brand-400 hover:bg-brand-50"
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <XIcon className="h-5 w-5" aria-hidden="true" /> : <MenuIcon className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      {/* ---- Phone and tablet menu ---- */}
      {open && (
        <nav
          id="mobile-nav"
          style={{ top: menuTop }}
          className="fixed inset-x-0 bottom-0 z-[55] overflow-y-auto overscroll-contain border-t border-hairline bg-white lg:hidden"
          aria-label="Main, mobile"
        >
          <ul className="container-page divide-y divide-hairline py-1">
            {NAV_LINKS.map((item) =>
              item.children ? (
                <li key={item.label} className="py-3">
                  <p className="font-sans text-eyebrow uppercase text-ink-muted">{item.label}</p>
                  <ul className="mt-2 space-y-0.5">
                    {item.children.map((child) => (
                      <li key={child.label}>
                        <Link
                          to={child.to}
                          onClick={() => setOpen(false)}
                          className="block rounded-md border-l-[3px] border-hairline py-2.5 pl-3 font-sans text-[0.9375rem] font-semibold text-brand-800 transition-colors duration-150 hover:border-brand-500 hover:bg-brand-50"
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ) : (
                <li key={item.label}>
                  <NavLink
                    to={item.to as string}
                    end={item.to === '/'}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) =>
                      `block border-l-[3px] py-3.5 pl-3 font-sans text-[0.9375rem] font-semibold transition-colors duration-150 ${
                        isActive ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-transparent text-ink-muted hover:text-brand-800'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              )
            )}
          </ul>
          <div className="container-page border-t border-hairline py-5">
            <SocialLinks variant="light" />
          </div>
        </nav>
      )}
    </>
  );
}
