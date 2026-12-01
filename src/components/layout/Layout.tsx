import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ACCESS_KEYS } from '../../lib/a11y';
import { UtilityBar } from './UtilityBar';
import { Header } from './Header';
import { Footer } from './Footer';
import { ProductsServices } from './ProductsServices';
import { ChatWidget } from '../ChatWidget';
import { RouteTransition } from '../ui/RouteTransition';

/**
 * The access keys (ACCESS_KEYS, lib/a11y.ts) as links. Out of the Tab order, so keyboard users are
 * not made to pass eight extra stops on every page, but still read by screen readers as a list.
 * "R" is on the skip link above.
 */
function AccessKeys() {
  return (
    <nav aria-label="Access keys" className="sr-only">
      <ul>
        {ACCESS_KEYS.filter((k) => k.to || k.action).map((k) =>
          <li key={k.key}>
            {k.to ? (
              <Link to={k.to} accessKey={k.key} tabIndex={-1}>
                {k.label}
              </Link>
            ) : (
              <button type="button" accessKey={k.key} tabIndex={-1} onClick={k.action}>
                {k.label}
              </button>
            )}
          </li>
        )}
      </ul>
    </nav>
  );
}

type LayoutProps = {
  children: React.ReactNode;
};

export function Layout({ children }: LayoutProps) {
  const { pathname, hash } = useLocation();
  const lastPathname = React.useRef(pathname);

  /* A new page jumps to its position instantly; only an in-page anchor jump on the same
   * page glides. `html` has `scroll-behavior: smooth`, and `behavior: 'auto'` defers to it,
   * so every navigation used to scroll the previous page's position visibly up to the top
   * behind the route-transition overlay. */
  React.useEffect(() => {
    const newPage = lastPathname.current !== pathname;
    lastPathname.current = pathname;
    const behavior: ScrollBehavior = newPage ? 'instant' : 'smooth';

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ block: 'start', behavior });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior });
  }, [pathname, hash]);

  return (
    <div id="top" className="flex min-h-screen w-full flex-col bg-surface">
      <RouteTransition />
      <a
        href="#main"
        accessKey="R"
        className="sr-only rounded-md focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[70] focus:bg-brand-800 focus:px-4 focus:py-2.5 focus:font-display focus:text-sm focus:font-semibold focus:text-white focus:shadow-raised"
      >
        Skip to main content
      </a>
      <AccessKeys />
      <UtilityBar />
      <Header />
      <main id="main" className="w-full flex-1">
        {children}
        <ProductsServices />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
}
