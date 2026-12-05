"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { company } from "@/config";
import { SALES_LINES, waLink } from "@/lib/site-config";

export function ContactForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "",
    message: "",
    website: "",
  });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [error, setError] = useState("");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function whatsAppText() {
    return [
      `Hello Amata Properties,`,
      ``,
      `Name: ${form.name}`,
      form.phone ? `Phone: ${form.phone}` : null,
      form.email ? `Email: ${form.email}` : null,
      form.interest ? `Topic: ${form.interest}` : null,
      ``,
      form.message || "I am interested in your developments.",
    ]
      .filter((l) => l !== null)
      .join("\n");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "submitting") return;
    setStatus("submitting");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => null)) as { errors?: Record<string, string[]> } | null;
        const first = data?.errors ? Object.values(data.errors).flat()[0] : undefined;
        throw new Error(first || "Something went wrong. Please try again or contact us on WhatsApp.");
      }
      window.gtag?.("event", "generate_lead", { form: "contact", interest: form.interest });
      setStatus("success");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-2 lg:items-start">
      {/* Left — why contact us */}
      <div>
        <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
          Send an Enquiry
        </p>
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-[2rem]">
          Tell Us What You&apos;re Looking For
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">
          Fill in the form and your message goes straight to our sales team. You can also
          continue the conversation on WhatsApp.
        </p>

        <div className="mt-10 space-y-6">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
              <MessageCircle className="size-5" />
            </span>
            <div>
              <p className="font-semibold">Instant WhatsApp Response</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Message us on WhatsApp for a quick answer. Agents typically reply within
                minutes during office hours.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Phone className="size-5" />
            </span>
            <div>
              <p className="font-semibold">Prefer to Call?</p>
              <p className="mt-0.5 text-sm text-muted-foreground">
                Direct lines to our sales team, with no call centres.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SALES_LINES.map(({ number, href }) => (
                  <a
                    key={number}
                    href={href}
                    className="rounded-full border border-border bg-background px-3 py-1 text-xs font-semibold transition hover:border-primary/50 hover:text-primary"
                  >
                    {number}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Direct WhatsApp button */}
        <a
          href={waLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2.5 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg"
        >
          <MessageCircle className="size-4" />
          Chat Directly on WhatsApp
        </a>
      </div>

      {/* Right — form */}
      {status === "success" ? (
        <div className="rounded-2xl border bg-card p-7 shadow-sm" role="status">
          <h3 className="text-xl font-semibold tracking-tight">
            Thanks, {form.name} — We&apos;ll Be in Touch Shortly.
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Your enquiry has been sent to our sales team. Need a faster answer?
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink(whatsAppText())}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:border-emerald-600/50 hover:text-emerald-700"
            >
              <MessageCircle className="size-4" />
              Continue on WhatsApp
            </a>
            <a
              href={`tel:${company.phone1Tel}`}
              className="inline-flex items-center gap-2.5 rounded-xl border border-border bg-background px-5 py-3 text-sm font-semibold transition hover:border-primary/50 hover:text-primary"
            >
              <Phone className="size-4" />
              {company.phone1}
            </a>
          </div>
        </div>
      ) : (
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border bg-card p-7 shadow-sm"
      >
        <input
          name="website"
          value={form.website}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="absolute -left-[9999px] h-0 w-0 opacity-0"
        />
        <div className="space-y-5">
          <label className="form-label">
            Your name <span className="text-destructive">*</span>
            <input
              name="name"
              required
              placeholder="e.g. Tinashe Moyo"
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full"
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="form-label">
              Phone number
              <input
                name="phone"
                type="tel"
                placeholder="+263 7X XXX XXXX"
                value={form.phone}
                onChange={handleChange}
                className="mt-1 w-full"
              />
            </label>
            <label className="form-label">
              Email address
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                className="mt-1 w-full"
              />
            </label>
          </div>

          <label className="form-label">
            I&apos;m interested in
            <select
              name="interest"
              value={form.interest}
              onChange={handleChange}
              className="mt-1 w-full"
            >
              <option value="">Select a topic…</option>
              <option>Viewing Available Stands</option>
              <option>Reserving a Stand</option>
              <option>Payment Plan Enquiry</option>
              <option>Existing Reservation or Instalment</option>
              <option>Buying or Selling a Home</option>
              <option>Commercial or Industrial Property</option>
              <option>Property Marketing or Development Partnership</option>
              <option>Investment Opportunities</option>
              <option>Agent Enquiry</option>
              <option>General Enquiry</option>
            </select>
          </label>

          <label className="form-label">
            Message
            <textarea
              name="message"
              placeholder="Tell us more about what you're looking for…"
              rows={4}
              value={form.message}
              onChange={handleChange}
              className="mt-1 w-full resize-none"
            />
          </label>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-sm text-destructive">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:bg-emerald-700 hover:shadow-lg active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {status === "submitting" ? "Sending…" : "Send Enquiry"}
        </button>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          We&apos;ll reply by phone or email, and you can continue on WhatsApp afterwards.
        </p>
      </form>
      )}
    </div>
  );
}
