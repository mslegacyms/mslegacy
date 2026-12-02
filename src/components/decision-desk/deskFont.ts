import { Manrope, Playfair_Display } from "next/font/google";

/** Playfair Display for Decision Desk headings. Scoped by overriding --font-display inside the desk wrapper. */
export const deskDisplayFont = Playfair_Display({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

/**
 * Manrope for Decision Desk body text, under its own variable. The site-wide --font-body
 * token is self-referential in globals.css and resolves to a system font, so the desk
 * does not rely on it.
 */
export const deskBodyFont = Manrope({
  variable: "--dd-font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});
