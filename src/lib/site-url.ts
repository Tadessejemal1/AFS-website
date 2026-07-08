/** Canonical site URL for meta tags and sitemap (set VITE_SITE_URL on Netlify). */
export function getSiteUrl(): string {
  const fromEnv = import.meta.env.VITE_SITE_URL?.replace(/\/$/, "");
  if (fromEnv) return fromEnv;
  if (typeof window !== "undefined") return window.location.origin;
  return "https://afs-fleet-ethiopia.netlify.app";
}
