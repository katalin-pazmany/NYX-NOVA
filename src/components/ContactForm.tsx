"use client";

import { useState, type FormEvent } from "react";

type Status = "idle" | "loading" | "success" | "error";

const FALLBACK_ERROR = "Something went wrong. Please try again.";

/** Thrown only for errors we've already put a user-facing message on. */
class ApiError extends Error {}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    setStatus("loading");
    setError("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new ApiError(body?.error ?? FALLBACK_ERROR);
      }

      setStatus("success");
      form.reset();
    } catch (err) {
      setStatus("error");
      // Only trust the thrown message when it's the ApiError we constructed
      // ourselves above (the API's returned error string). Anything else —
      // a network failure, DNS error, CORS issue, etc. — gets the generic
      // fallback so we never leak a raw browser error message to the user.
      setError(err instanceof ApiError ? err.message : FALLBACK_ERROR);
    }
  }

  if (status === "success") {
    return <p className="mt-9 text-white/70">Thanks — I&apos;ll get back to you soon.</p>;
  }

  return (
    <div className="mt-9">
      <form onSubmit={handleSubmit} className="mx-auto flex max-w-md flex-col gap-3 text-left">
        <input
          name="name"
          placeholder="Name"
          required
          maxLength={100}
          className="pill rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-purple-glow/50"
        />
        <input
          name="email"
          type="email"
          placeholder="Email"
          required
          maxLength={200}
          className="pill rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-purple-glow/50"
        />
        <textarea
          name="message"
          placeholder="What are you building?"
          rows={4}
          required
          maxLength={5000}
          className="pill rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/40 outline-none focus:border-purple-glow/50"
        />
        {status === "error" && <p className="text-sm text-red-300">{error}</p>}
        <button
          type="submit"
          disabled={status === "loading"}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-blue to-purple px-7 py-3.5 text-sm font-medium text-white shadow-[0_8px_40px_-8px_rgba(90,60,220,0.7)] hover:shadow-[0_10px_50px_-6px_rgba(120,80,255,0.85)] transition-all disabled:opacity-60"
        >
          {status === "loading" ? "Sending…" : "Send message"}
        </button>
      </form>
      <a
        href="mailto:pazmany.katalin2915@gmail.com"
        className="mt-4 inline-block text-sm text-white/50 hover:text-white/80 transition-colors"
      >
        or email me directly at pazmany.katalin2915@gmail.com
      </a>
    </div>
  );
}
