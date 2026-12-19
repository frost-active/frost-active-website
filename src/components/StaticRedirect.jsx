import { useEffect } from 'react';

/**
 * Hands a route over to a static HTML page in /public (e.g. /prebook -> public/prebook.html).
 * A full page load is needed because these pages are plain HTML, not React.
 * In production, Firebase Hosting serves them at the clean URL through the rewrites in firebase.json.
 * In local dev (vite), the clean URL would come back to React, so the .html file is opened instead.
 */
export default function StaticRedirect({ to }) {
  useEffect(() => {
    window.location.replace(import.meta.env.DEV ? `${to}.html` : to);
  }, [to]);
  return null;
}
