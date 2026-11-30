import { NOINDEX_ROUTES, SITE_BASE } from "../consts.ts";

const normalize = (path: string) => `/${path.replace(/^\/+|\/+$/g, "")}`;

const excluded = new Set(NOINDEX_ROUTES.map(normalize));
const base = normalize(SITE_BASE);

/** Controleert of een route verborgen moet blijven voor zoekmachines. Gebruikt door BaseHead en de sitemap. */
export function isNoindexRoute(pathname: string): boolean {
  let path = normalize(pathname);
  if (base !== "/" && (path === base || path.startsWith(`${base}/`))) {
    path = normalize(path.slice(base.length));
  }
  return excluded.has(path);
}
