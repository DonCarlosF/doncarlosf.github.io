/**
 * One place that decides the site's canonical URL and whether search engines
 * may index it.
 *
 *   NEXT_PUBLIC_SITE_URL set      -> that URL; indexing ON (the real launch).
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

/** True only once a real canonical domain has been configured. */
export const allowIndexing: boolean = Boolean(explicit);
