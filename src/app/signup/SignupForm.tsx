"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function SignupForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwörter stimmen nicht überein");
      return;
    }

    if (form.password.length < 6) {
      setError("Passwort muss mindestens 6 Zeichen lang sein");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password }),
      });
      const data = await res.json();
      if (res.ok) {
        router.push("/login");
      } else {
        setError(data.error || "Registrierung fehlgeschlagen");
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
        <label className="block text-sm font-medium text-gray-700 mb-2">Vollständiger Name</label>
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
          placeholder="Mindestens 6 Zeichen"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Passwort bestätigen</label>
        <input
          type="password"
          required
          value={form.confirmPassword}
          onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-plant-500 focus:border-plant-500 outline-none transition-all text-gray-900"
          placeholder="Passwort wiederholen"
        />
      </div>
      <button
        type="submit"
        disabled={loading}
        className="w-full px-6 py-4 bg-gradient-to-r from-plant-500 to-plant-600 text-white rounded-xl font-bold text-lg shadow-lg hover:shadow-plant-300 transition-all duration-300 transform hover:scale-[1.02] disabled:opacity-50"
      >
        {loading ? "Wird registriert..." : "Konto erstellen"}
      </button>
      <p className="text-center text-sm text-gray-500">
        Bereits ein Konto?{" "}
        <Link href="/login" className="text-plant-600 font-semibold hover:text-plant-800 transition-colors">
          Anmelden
        </Link>
      </p>
    </form>
  );
}
