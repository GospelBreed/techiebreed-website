/** Public sections that never show Google ads, including every page below them. */
const AD_FREE_SECTIONS = ["/our-work"];

export function isAdFree(pathname: string): boolean {
  return AD_FREE_SECTIONS.some((s) => pathname === s || pathname.startsWith(`${s}/`));
}

/** Spread on a link: no full-screen Google ad when it leads to an ad-free page. */
export function adLinkProps(href: string): { "data-google-vignette"?: "false" } {
  return isAdFree(href) ? { "data-google-vignette": "false" } : {};
}
