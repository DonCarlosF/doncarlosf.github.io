/**
 * One place that decides the site's canonical URL and whether search engines
 * may index it.
 *
 *   NEXT_PUBLIC_SITE_URL set to a real domain -> that URL; indexing ON (launch).
 *   NEXT_PUBLIC_SITE_URL set to *.vercel.app  -> that URL; indexing OFF.
 *   unset, on Vercel              -> the project's production *.vercel.app URL;
 *                                    indexing OFF (staging, so Google doesn't
 *                                    index a duplicate church site full of
 *                                    sample content before cutover).
 *   unset, anywhere else          -> placeholder; indexing OFF.
 *
 * Launch = set NEXT_PUBLIC_SITE_URL=https://kingdombuilderscf.org in Vercel and
 * redeploy. Nothing else needs to change.
 */

const PLACEHOLDER = "https://kingdombuilders.example";

function vercelProductionUrl(): string | undefined {
  const host =
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
  return host ? `https://${host.replace(/^https?:\/\//, "")}` : undefined;
}

const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();

export const siteUrl: string = (explicit || vercelProductionUrl() || PLACEHOLDER).replace(/\/+$/, "");

/** Hosts that are never the church's real public address. */
function isStagingHost(url: string): boolean {
  try {
    const host = new URL(url).hostname;
    return host.endsWith(".vercel.app") || host.endsWith(".example") || host === "localhost";
  } catch {
    return true;
  }
}

/** True only once a real canonical domain (not *.vercel.app) has been configured. */
export const allowIndexing: boolean = Boolean(explicit) && !isStagingHost(siteUrl);
