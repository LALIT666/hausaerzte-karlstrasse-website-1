"use client";

import { useState } from "react";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [consent, setConsent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!consent) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus("success");
        setForm({ name: "", email: "", message: "" });
        setConsent(false);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-plant-100 p-8 shadow-lg space-y-6">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
        <input
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-plant-500 focus:border-plant-500 outline-none transition-all text-gray-900"
          placeholder="Ihr Name"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">E-Mail-Adresse *</label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-plant-500 focus:border-plant-500 outline-none transition-all text-gray-900"
          placeholder="ihre@email.de"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Nachricht *</label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-plant-500 focus:border-plant-500 outline-none transition-all resize-none text-gray-900"
          placeholder="Ihre Nachricht an uns..."
        />
      </div>
      <div className="flex items-start gap-3">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 w-4 h-4 rounded border-gray-300 text-plant-600 focus:ring-plant-500"
          required
        />
        <p className="text-xs text-gray-500">
          Hiermit erkläre ich mich einverstanden, dass meine in das
          Kontaktformular eingegebenen Daten elektronisch gespeichert und zum
          Zweck der Kontaktaufnahme verarbeitet und genutzt werden. Mir ist
          bekannt, dass ich meine Einwilligung jederzeit widerrufen kann.
        </p>
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full px-6 py-4 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {status === "sending" ? "Wird gesendet..." : "Nachricht senden"}
      </button>

      {status === "success" && (
        <div className="bg-plant-50 text-plant-700 rounded-xl p-4 text-sm font-medium border border-plant-200">
          ✓ Ihre Nachricht wurde erfolgreich gesendet. Wir melden uns bei Ihnen!
        </div>
      )}
      {status === "error" && (
        <div className="bg-red-50 text-red-700 rounded-xl p-4 text-sm font-medium border border-red-200">
          ✗ Ein Fehler ist aufgetreten. Bitte versuchen Sie es erneut.
        </div>
      )}
    </form>
  );
}
