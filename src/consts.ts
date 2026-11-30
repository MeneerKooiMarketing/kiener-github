/** Site-naam. Wordt achter elke paginatitel gezet en gebruikt als `og:site_name`. */
export const SITE_NAME = "Kiener";
/** Standaard meta-description voor pagina's zonder eigen description. */
export const SITE_DESCRIPTION =
  "Kiener helpt je met slimme, stijlvolle hulpmiddelen om comfortabel en zelfstandig thuis te wonen. Ontdek alles op kiener.nl.";
/** Canonieke origin (zonder pad). */
export const SITE_URL = "https://meneerkooimarketing.github.io";
/** Pad waaronder de site op GitHub Pages draait (de repo-naam). Gebruik "/" bij een eigen domein. */
export const SITE_BASE = "/kiener-github";
/** BCP 47-locale voor datums en getallen. */
export const SITE_LOCALE = "nl-NL";
/** Routes die niet in zoekmachines en de sitemap komen. */
export const NOINDEX_ROUTES: string[] = ["/404"];

/** De hoofdsite. Alle links naar producten en diensten gaan hierheen. */
export const MAIN_SITE = "https://kiener.nl";

/** Voegt UTM-tags toe aan een link naar kiener.nl, zodat je in Analytics ziet wat deze site oplevert. */
export function kienerUrl(path = "/", campaign = "minisite"): string {
  const url = new URL(path, MAIN_SITE);
  url.searchParams.set("utm_source", "github-pages");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", campaign);
  return url.href;
}

/** Interne link binnen deze site, inclusief het base-pad. */
export function sitePath(path = "/"): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, "");
  return `${base}/${path.replace(/^\//, "")}`;
}

/** Contactgegevens, gelijk aan kiener.nl. */
export const CONTACT = {
  phone: "088 111 4044",
  phoneHref: "tel:+31881114044",
  street: "Zeppelinlaan 2",
  postalCode: "9207 JG",
  city: "Drachten",
};
