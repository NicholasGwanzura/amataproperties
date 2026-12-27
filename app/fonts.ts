import { Albert_Sans } from "next/font/google";

/** One family for the whole site: headings and body. */
export const fontBody = Albert_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-body",
});
