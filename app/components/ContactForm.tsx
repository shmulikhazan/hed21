"use client";

import { useState } from "react";

type FormState = "idle" | "sending" | "sent";
type Values = { name: string; phone: string; message: string };
type Errors = Partial<Record<keyof Values, string>>;

export default function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [values, setValues] = useState<Values>({ name: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});

  function validate(): Errors {
    const e: Errors = {};
    if (!values.name.trim()) e.name = "נא להזין שם";
    if (!values.phone.trim()) e.phone = "נא להזין מספר טלפון";
    else if (!/^[\d\-+\s]{9,15}$/.test(values.phone.trim())) e.phone = "מספר טלפון לא תקין";
    return e;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setState("sending");
    await new Promise((r) => setTimeout(r, 1000));
    setState("sent");
  }

  if (state === "sent") {
    return (
      <div className="flex flex-col items-center justify-center py-10 text-center gap-4">
        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center">
          <svg className="w-8 h-8 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div>
          <p className="text-white font-bold text-xl mb-1">ההודעה נשלחה!</p>
          <p className="text-slate-400">אחזור אליך בהקדם האפשרי.</p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div>
        <label htmlFor="contact-name" className="block text-slate-300 text-sm font-medium mb-1.5">
          שם <span className="text-indigo-400" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          autoComplete="name"
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          className={`w-full bg-white/[0.08] border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 transition-colors duration-150 ${
            errors.name
              ? "border-red-500 focus:ring-red-500/40"
              : "border-white/10 focus:ring-indigo-500/40 focus:border-indigo-500/50"
          }`}
          placeholder="השם שלך"
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          aria-invalid={!!errors.name}
          aria-required="true"
        />
        {errors.name && (
          <p id="contact-name-error" role="alert" className="mt-1.5 text-red-400 text-xs">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-phone" className="block text-slate-300 text-sm font-medium mb-1.5">
          טלפון <span className="text-indigo-400" aria-hidden="true">*</span>
        </label>
        <input
          id="contact-phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={(e) => setValues({ ...values, phone: e.target.value })}
          className={`w-full bg-white/[0.08] border rounded-xl px-4 py-3 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 transition-colors duration-150 ${
            errors.phone
              ? "border-red-500 focus:ring-red-500/40"
              : "border-white/10 focus:ring-indigo-500/40 focus:border-indigo-500/50"
          }`}
          placeholder="052-4003832"
          aria-describedby={errors.phone ? "contact-phone-error" : undefined}
          aria-invalid={!!errors.phone}
          aria-required="true"
        />
        {errors.phone && (
          <p id="contact-phone-error" role="alert" className="mt-1.5 text-red-400 text-xs">
            {errors.phone}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="contact-message" className="block text-slate-300 text-sm font-medium mb-1.5">
          תיאור קצר של הבעיה
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={values.message}
          onChange={(e) => setValues({ ...values, message: e.target.value })}
          className="w-full bg-white/[0.08] border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500/50 transition-colors duration-150 resize-none"
          placeholder="תאר בקצרה את הבעיה שאתה מתמודד איתה..."
        />
      </div>

      <button
        type="submit"
        disabled={state === "sending"}
        className="w-full bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 disabled:opacity-60 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-bold text-base transition-all duration-200 hover:scale-[1.02] active:scale-[0.99] shadow-lg shadow-indigo-500/25 cursor-pointer"
        aria-busy={state === "sending"}
      >
        {state === "sending" ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24" aria-hidden="true">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            שולח...
          </span>
        ) : (
          "שלח ואחזור אליך בהקדם"
        )}
      </button>
    </form>
  );
}
