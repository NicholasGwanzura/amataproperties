import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";

export const fontBody = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});

export const fontHeading = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["600"],
  display: "swap",
  variable: "--font-heading",
  fallback: ["Georgia", "serif"],
});
