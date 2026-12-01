/**
 * Accessibility helpers shared by the top bar, the access keys and the site search.
 *
 * The DICT government website template (GWTD v1.6) asks for a search in the top bar, access keys,
 * and a high-contrast mode. The search window itself lives in SiteSearch (masthead); other
 * places open it through this event instead of rendering a second search box.
 */
export const OPEN_SEARCH_EVENT = 'site-search:open';

export function openSiteSearch() {
  window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
}

/**
 * Access keys (GWTD accessibility checkpoint MS 2-4), with the keys of the DICT government website
 * template (iGovPhil gwt-wordpress header.php). Rendered by Layout; listed on /accessibility.
 */
export const ACCESS_KEYS: { key: string; label: string; to?: string; action?: () => void }[] = [
  { key: '0', label: 'Accessibility statement', to: '/accessibility' },
  { key: 'h', label: 'Home', to: '/' },
  { key: 'c', label: 'Contact us', to: '/contact' },
  { key: 'k', label: 'Feedback (report a concern)', to: '/report' },
  { key: 'q', label: 'Frequently asked questions', to: '/faq' },
  { key: 's', label: 'Search', action: openSiteSearch },
  { key: 'R', label: 'Skip to main content' },
  { key: 'M', label: 'Site map', to: '/sitemap' },
];

/* High contrast: a class on <html> that index.css turns into white-on-black with yellow links,
 * as the template's a11y-contrast style does. Remembered on the device. */
const CONTRAST_KEY = 'magallanes_high_contrast';
export const CONTRAST_CLASS = 'a11y-contrast';

export function readHighContrast(): boolean {
  try {
    return localStorage.getItem(CONTRAST_KEY) === '1';
  } catch {
    return false;
  }
}

export function applyHighContrast(on: boolean) {
  document.documentElement.classList.toggle(CONTRAST_CLASS, on);
  try {
    if (on) localStorage.setItem(CONTRAST_KEY, '1');
    else localStorage.removeItem(CONTRAST_KEY);
  } catch {
    // localStorage may be unavailable (private browsing): the setting still applies for this visit.
  }
}
