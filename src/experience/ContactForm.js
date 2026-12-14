"use client";

import { useState } from "react";
import { copy, t } from "./content";
import { useLang } from "./LanguageContext";

const fieldDark =
  "mt-2 w-full rounded-xl bg-black/40 border border-white/10 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-emerald-400/70 focus:outline-none";
const labelDark = "block text-xs uppercase tracking-[0.18em] text-teal-200/70";

export default function ContactForm({ theme = "dark" }) {
  const { lang } = useLang();
  const form = copy.contact.form;
  const modev = theme === "modev";
  const labelClass = modev ? "m-label" : labelDark;
  const fieldClass = modev ? "m-field" : fieldDark;
  const [sendMessage, setSendMessage] = useState("");
  const [error, setError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [lastSubmit, setLastSubmit] = useState(0);

  const sendEmail = (event) => {
    event.preventDefault();
    const now = Date.now();

    if (now - lastSubmit < 5000) {
      setError(true);
      setSendMessage(
        lang === "de"
          ? "Bitte warten Sie einen Moment vor dem nächsten Versuch."
          : "Please wait a moment before trying again."
      );
      return;
    }

    const data = new FormData(event.target);
    if (data.get("honeypot")) return;

    const payload = {
      name: data.get("name") || "",
      email: data.get("email") || "",
      project: data.get("project") || "",
      budget: data.get("budget") || "",
    };

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email);
    if (!emailOk || payload.project.length < 10) {
      setError(true);
      setSendMessage(
        lang === "de"
          ? "Bitte füllen Sie alle Felder korrekt aus. Die Projektbeschreibung muss mindestens 10 Zeichen lang sein."
          : "Please fill out all fields correctly. Project description must be at least 10 characters long."
      );
      return;
    }

    setIsLoading(true);
    setError(false);
    setSendMessage("");

    setTimeout(() => {
      setSendMessage(
        lang === "de"
          ? "Nachricht erfolgreich gesendet! Ich melde mich innerhalb von 24h."
          : "Message sent successfully! I'll get back to you within 24 hours."
      );
      setLastSubmit(now);
      event.target.reset();
      setIsLoading(false);
    }, 1200);
  };

  return (
    <form className="space-y-4" onSubmit={sendEmail}>
      <div className="absolute -left-[5000px]" aria-hidden="true">
        <input type="text" name="honeypot" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="grid sm:grid-cols-2 gap-3">
        <label className={labelClass}>
          {t(form.name, lang)}
          <input
            type="text"
            name="name"
            required
            placeholder={t(form.placeholderName, lang)}
            className={fieldClass}
          />
        </label>
        <label className={labelClass}>
          {form.email}
          <input
            type="email"
            name="email"
            required
            placeholder="max@company.com"
            className={fieldClass}
          />
        </label>
      </div>
      <label className={labelClass}>
        {t(form.project, lang)}
        <textarea
          name="project"
          rows={4}
          required
          placeholder={t(form.placeholderProject, lang)}
          className={`${fieldClass} resize-none`}
        />
      </label>
      <label className={labelClass}>
        {form.budget}
        <select
          name="budget"
          className={fieldClass}
        >
          <option value="">{t(form.select, lang)}</option>
          <option value="2500-5000">€2.500 - €5.000</option>
          <option value="5000-10000">€5.000 - €10.000</option>
          <option value="10000+">€10.000+</option>
        </select>
      </label>
      <button
        type="submit"
        disabled={isLoading}
        className={
          modev
            ? "m-btn m-btn--primary m-btn--block disabled:opacity-50"
            : "w-full rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:brightness-110 disabled:opacity-50"
        }
      >
        {isLoading ? t(form.sending, lang) : t(form.submit, lang)}
      </button>
      <p className={`text-center text-xs ${modev ? "m-form-note" : "text-white/45"}`}>
        {t(form.guarantee, lang)}
      </p>
      {sendMessage ? (
        <p className={`text-sm ${error ? "text-rose-400" : "text-emerald-300"}`}>
          {sendMessage}
        </p>
      ) : null}
    </form>
  );
}
