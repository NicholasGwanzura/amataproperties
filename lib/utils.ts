import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function money(value: number | string) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0
  }).format(typeof value === "string" ? parseFloat(value) : value);
}

export function percent(value: number) {
  return `${Math.round(value * 100)}%`;
}

/** USD with cents only when the amount is not a whole number (e.g. US$194,386.50, US$30,925). */
export function usd(amount: number, options: { decimals?: "auto" | number } = {}) {
  const { decimals = "auto" } = options;
  const digits = decimals === "auto" ? (Number.isInteger(amount) ? 0 : 2) : decimals;
  const formatted = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(amount);
  return `US$${formatted}`;
}
