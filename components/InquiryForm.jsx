"use client";

import { useState } from "react";

const EMPTY = { name: "", email: "", phone: "", travelDate: "", message: "" };

const labelClass =
  "mb-1.5 font-mono text-[0.85rem] uppercase tracking-wide text-muted dark:text-[#B4BE96]";
const inputClass =
  "w-full rounded-lg border border-ocean/30 bg-white dark:bg-panel2 dark:text-foam [color-scheme:light] dark:[color-scheme:dark] px-[13px] py-[11px] text-[0.95rem] text-ink focus:outline-2 focus:outline-ocean";

export default function InquiryForm() {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const onChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus(null);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Submission failed.");
      setStatus({ ok: true, msg: "Thank you! Your trip inquiry has been received." });
      setForm(EMPTY);
    } catch (err) {
      setStatus({ ok: false, msg: err.message });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={onSubmit}
      className="mt-2 grid max-w-[720px] grid-cols-2 gap-4 max-[600px]:grid-cols-1"
    >
      <div className="flex flex-col">
        <label htmlFor="inq-name" className={labelClass}>Name</label>
        <input id="inq-name" name="name" autoComplete="name" className={inputClass} value={form.name} onChange={onChange} required />
      </div>
      <div className="flex flex-col">
        <label htmlFor="inq-email" className={labelClass}>Email</label>
        <input id="inq-email" name="email" type="email" autoComplete="email" className={inputClass} value={form.email} onChange={onChange} required />
      </div>
      <div className="flex flex-col">
        <label htmlFor="inq-phone" className={labelClass}>Phone</label>
        <input id="inq-phone" name="phone" type="tel" autoComplete="tel" className={inputClass} value={form.phone} onChange={onChange} />
      </div>
      <div className="flex flex-col">
        <label htmlFor="inq-date" className={labelClass}>Travel date</label>
        <input id="inq-date" name="travelDate" type="date" className={inputClass} value={form.travelDate} onChange={onChange} />
      </div>
      <div className="col-span-2 flex flex-col">
        <label htmlFor="inq-message" className={labelClass}>Message</label>
        <textarea id="inq-message" name="message" rows="4" className={inputClass} value={form.message} onChange={onChange} />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="col-span-2 justify-self-start rounded-lg bg-ocean px-7 py-3 font-display text-[1rem] font-bold text-white transition hover:-translate-y-[2px] hover:bg-deep disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send inquiry"}
      </button>
      {status && (
        <p
          role="status"
          aria-live="polite" className={`col-span-2 text-[0.95rem] ${status.ok ? "font-semibold text-ocean dark:text-gold" : "text-sunset dark:text-[#EBEBD8]"}`}>
          {status.msg}
        </p>
      )}
    </form>
  );
}