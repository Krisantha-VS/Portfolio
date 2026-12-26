/**
 * Site-wide config and content flags.
 *
 * `showTrust` gates every piece of content that still needs real input from the
 * owner (client quotes, certifications, university, the merchant quote and the
 * "four layers" note on the case study). While it is off, gated values are
 * `null` and never render. The placeholder test walks every data export, so
 * turning the flag on before the placeholders are replaced fails CI.
 */
export const flags = {
  showTrust: false,
  /** public/Krisantha_Sarma_CV.pdf exists, so the CV buttons are shown. */
  showCv: true,
} as const;

export const siteUrl = "https://krisantha-sarma.com.lk";
export const cvPath = "/Krisantha_Sarma_CV.pdf";
export const accent = "#FF5A1F";

/** Returns the value only when trust content is switched on. */
export function gated<T>(value: T): T | null {
  return flags.showTrust ? value : null;
}
