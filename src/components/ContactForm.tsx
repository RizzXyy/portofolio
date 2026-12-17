"use client";

import { useState, FormEvent } from "react";

type StatusState =
  | { type: "idle" }
  | { type: "loading" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<StatusState>({ type: "idle" });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus({
        type: "error",
        message: "Lengkapi nama, email aktif, dan pesan terlebih dahulu.",
      });
      return;
    }

    setStatus({ type: "loading" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data?.error || "Gagal mengirim pesan.");
      }

      setStatus({
        type: "success",
        message:
          data?.message || "Pesan berhasil dikirim! Terima kasih sudah menghubungi.",
      });
      setName("");
      setEmail("");
      setMessage("");
    } catch (err) {
      setStatus({
        type: "error",
        message:
          err instanceof Error
            ? err.message
            : "Terjadi kesalahan saat mengirim pesan.",
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-xs font-bold opacity-80"
          >
            Nama / Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nama kamu"
            className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-xs font-bold opacity-80"
          >
            Email Aktif
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="email@contoh.com"
            className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-xs font-bold opacity-80"
        >
          Pesan / Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ceritakan tentang proyek, kolaborasi, lomba, atau kesempatan magang..."
          className="w-full rounded-lg border-2 border-zinc-900 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-blue-600 focus:outline-none"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status.type === "loading"}
          className="inline-flex items-center gap-2 rounded-lg border-2 border-zinc-900 bg-emerald-500 px-5 py-2.5 text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_#18181b] transition hover:-translate-y-0.5 hover:bg-emerald-400 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <span>✈</span>
          <span>
            {status.type === "loading" ? "Mengirim..." : "Kirim Pesan"}
          </span>
        </button>

        {status.type === "success" && (
          <p className="rounded-lg border border-emerald-600 bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-800">
            ✓ {status.message}
          </p>
        )}

        {status.type === "error" && (
          <p className="rounded-lg border border-red-600 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700">
            ✕ {status.message}
          </p>
        )}
      </div>
    </form>
  );
}