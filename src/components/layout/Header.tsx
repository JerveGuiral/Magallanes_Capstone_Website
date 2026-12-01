import React from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { MenuIcon, XIcon } from 'lucide-react';
import { NAV_LINKS, SITE } from '../../data/site';
import { SiteSearch } from '../search/SiteSearch';
import { SocialLinks } from './SocialLinks';
import { SealImage } from '../ui/Picture';
import { PhilippineTime } from './PhilippineTime';

/**
 * The masthead of the DICT government website template: the seal, then "Republic of the
 * Philippines", a rule, the province and the municipality (GWTD v1.6, 3.1.5). The navigation
 * menu lives in the dark top bar above it (UtilityBar), so there is one header and one menu.
 *
 *   · Desktop: the masthead scrolls away; the top bar, with the menu, stays pinned.
 *   · Phones and tablets: the top bar scrolls away and the masthead stays pinned, compacting
 *     once scrolled, with the search and the menu button.
 *
 * Rendered straight into the page layout (no wrapper element): a sticky element only sticks
 * within its parent, and inside a header-sized wrapper it scrolled away with the wrapper.
 */
export function Header() {
  const [open, setOpen] = React.useState(false);
  const [menuTop, setMenuTop] = React.useState(0);
  const mastheadRef = React.useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  /* Drives the compact state of the pinned phone masthead. Passive listener — this must never
   * block scrolling. */
  const [condensed, setCondensed] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 72);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => setOpen(false), [pathname]);

  /* The open phone menu covers the page below the masthead and scrolls on its own; the page
   * behind it is locked. Its top is measured, because the masthead is taller at the top of the
   * page than once compacted. */
  React.useEffect(() => {
    if (!open) return;
    const place = () => setMenuTop(Math.max(0, mastheadRef.current?.getBoundingClientRect().bottom ?? 0));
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
      <header
        ref={mastheadRef}
        className={`sticky top-0 z-40 w-full border-b border-hairline bg-white/95 backdrop-blur transition-shadow duration-200 ease-gov lg:static lg:bg-white lg:backdrop-blur-none ${
          condensed ? 'shadow-card lg:shadow-none' : ''
        }`}
      >
        <div
          className={`container-page flex items-center justify-between gap-6 transition-all duration-200 ease-gov lg:py-4 ${
            condensed ? 'py-2' : 'py-4'
          }`}
        >
          <NavLink to="/" className="flex items-center gap-3.5" aria-label="Municipality of Magallanes — home">
            {/* The template caps the logo at 100px tall; this one is 80px on desktop. */}
            <SealImage
              alt="Municipal seal of Magallanes, Agusan del Norte"
              priority
              className={`shrink-0 object-contain transition-all duration-200 ease-gov lg:h-20 lg:w-20 ${
                condensed ? 'h-10 w-10' : 'h-14 w-14'
              }`}
            />
            {/* The masthead lines of the government website template, in its order: "Republic of
                the Philippines", a rule, the department (here the province), the agency name.
                The compacted phone masthead keeps only the name. */}
            <span className="leading-tight">
              <span
                className={`font-sans text-[0.625rem] font-bold uppercase tracking-[0.12em] text-ink-muted sm:text-[0.6875rem] lg:block ${
                  condensed ? 'hidden' : 'block'
                }`}
              >
                Republic of the Philippines
              </span>
              <span
                className={`my-1 h-px w-full max-w-[15rem] bg-ink-muted/40 lg:my-1.5 lg:block ${condensed ? 'hidden' : 'block'}`}
                aria-hidden="true"
              />
              {/* Dropped on the narrowest phones (under 360px), where the name already takes two lines. */}
              <span className={`text-xs text-ink-muted max-[359px]:!hidden sm:text-[0.8125rem] lg:block ${condensed ? 'hidden' : 'block'}`}>
                Province of Agusan del Norte
              </span>
              <span className="block font-display text-[0.9375rem] font-extrabold tracking-[-0.015em] text-brand-800 min-[360px]:text-[1.0625rem] sm:text-xl lg:text-2xl">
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
