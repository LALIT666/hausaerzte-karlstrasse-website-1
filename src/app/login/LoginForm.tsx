"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/");
        router.refresh();
      } else {
        setError(data.error || "Anmeldung fehlgeschlagen");
      }
    } catch {
      setError("Verbindungsfehler");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-plant-100 p-8 shadow-xl animate-fade-in-up delay-200 space-y-5">
      {error && (
        <div className="bg-red-50 text-red-700 rounded-xl p-4 text-sm border border-red-200">
          {error}
        </div>
      )}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">E-Mail</label>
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
        <label className="block text-sm font-medium text-gray-700 mb-2">Passwort</label>
        <input
          type="password"
          required
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-plant-500 focus:border-plant-500 outline-none transition-all text-gray-900"
          placeholder="••••••••"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-4 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50"
      >
        {loading ? "Wird angemeldet..." : "Anmelden"}
      </button>
      <p className="text-center text-sm text-gray-500">
        Noch kein Konto?{" "}
        <Link href="/signup" className="text-plant-600 font-semibold hover:text-plant-800 transition-colors">
          Registrieren
        </Link>
      </p>
    </form>
  );
}
