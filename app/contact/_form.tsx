"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { pill } from "@/components/marketing";
import { company } from "@/config";
import { waLink } from "@/lib/site-config";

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
    <>
      {status === "success" ? (
        <div className="rounded-2xl border bg-card p-5 sm:p-7" role="status">
          <h3 className="text-xl font-semibold tracking-tight">
            Thanks, {form.name}. We&apos;ll Be in Touch Shortly.
          </h3>
          <p className="mt-2 text-sm text-muted-foreground">
            Your enquiry has been sent to our sales team. Need a faster answer?
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={waLink(whatsAppText())}
              target="_blank"
              rel="noopener noreferrer"
              className={pill("red", "bg-emerald-700 hover:bg-emerald-800")}
            >
              <MessageCircle className="size-4" />
              Continue on WhatsApp
            </a>
            <a
              href={`tel:${company.phone1Tel}`}
              className={pill("outline")}
            >
              <Phone className="size-4" />
              {company.phone1}
            </a>
          </div>
        </div>
      ) : (
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border bg-card p-5 sm:p-7"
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
            <span>Your name <span className="text-destructive">*</span></span>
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
          className={pill("red", "mt-6 w-full")}
        >
          {status === "submitting" ? "Sending…" : "Send Enquiry"}
        </button>

        <p className="mt-3 text-center text-xs text-muted-foreground">
          We&apos;ll reply by phone or email, and you can continue on WhatsApp afterwards.
        </p>
      </form>
      )}
    </>
  );
}
