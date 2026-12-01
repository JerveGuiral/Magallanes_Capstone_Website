import React from 'react';

const PST_DATE = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
const PST_TIME = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit', second: '2-digit' });
const PST_TIME_SHORT = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Manila', hour: 'numeric', minute: '2-digit' });

function useNow(intervalMs: number) {
  const [now, setNow] = React.useState(() => new Date());
  React.useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(timer);
  }, [intervalMs]);
  return now;
}

/**
 * Philippine Standard Time, which RA 10535 (the Philippine Standard Time Act) requires on the
 * websites of national and local government offices, and the DICT government website template
 * shows on every page.
 *
 *   masthead — the full date and time, at the masthead's right (desktop).
 *   bar      — "PST 8:54 PM" in the dark top bar, where the masthead has no room (phones, tablets).
 */
export function PhilippineTime({ variant }: { variant: 'masthead' | 'bar' }) {
  const now = useNow(variant === 'masthead' ? 1000 : 15_000);

  if (variant === 'bar') {
    return (
      <time dateTime={now.toISOString()} className="whitespace-nowrap tabular-nums">
        <abbr title="Philippine Standard Time" className="font-bold no-underline">
          PST
        </abbr>{' '}
        {PST_TIME_SHORT.format(now)}
      </time>
    );
  }

  return (
    <div className="text-right leading-tight">
      <p className="font-sans text-[0.6875rem] font-bold uppercase tracking-[0.08em] text-ink-muted">Philippine Standard Time</p>
      <time dateTime={now.toISOString()} className="mt-1 block text-[0.8125rem] text-ink">
        {PST_DATE.format(now)}, <span className="font-semibold tabular-nums">{PST_TIME.format(now)}</span>
      </time>
    </div>
  );
}
