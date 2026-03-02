"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function RegisterForm() {
  const [status, setStatus] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("");
    const formData = new FormData(event.currentTarget);
    const password = String(formData.get("password") || "");
    const confirmPassword = String(formData.get("confirmPassword") || "");

    if (password !== confirmPassword) {
      setStatus("Passwords do not match.");
      return;
    }

    if (!formData.get("terms")) {
      setStatus("You must accept terms and privacy policy.");
      return;
    }

    setIsSubmitting(true);

    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(formData.get("name") || ""),
        email: String(formData.get("email") || ""),
        password,
      }),
    });

    if (!res.ok) {
      setStatus("Registration failed.");
      setIsSubmitting(false);
      return;
    }

    setStatus("Registered successfully. Redirecting to login...");
    setTimeout(() => {
      router.push("/account/login");
    }, 900);
  }

  return (
    <form className="space-y-5" onSubmit={onSubmit}>
      <div className="space-y-2">
        <label className="text-sm font-bold px-1" htmlFor="name">
          Full Name
        </label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 notranslate" translate="no">
            person
          </span>
          <input
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#38e0c4] focus:border-transparent outline-none transition-all"
            id="name"
            name="name"
            placeholder="Enter your full name"
            required
            type="text"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold px-1" htmlFor="email">
          Email Address
        </label>
        <div className="relative">
          <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 notranslate" translate="no">
            mail
          </span>
          <input
            className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#38e0c4] focus:border-transparent outline-none transition-all"
            id="email"
            name="email"
            placeholder="hello@adventure.com"
            required
            type="email"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-sm font-bold px-1" htmlFor="password">
            Password
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 notranslate" translate="no">
              lock
            </span>
            <input
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#38e0c4] focus:border-transparent outline-none transition-all"
              id="password"
              name="password"
              placeholder="••••••••"
              required
              type="password"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-sm font-bold px-1" htmlFor="confirmPassword">
            Confirm
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 notranslate" translate="no">
              lock_reset
            </span>
            <input
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-[#38e0c4] focus:border-transparent outline-none transition-all"
              id="confirmPassword"
              name="confirmPassword"
              placeholder="••••••••"
              required
              type="password"
            />
          </div>
        </div>
      </div>

      <div className="flex items-start gap-3 py-2">
        <input className="mt-1 w-5 h-5 rounded border-slate-300 text-[#38e0c4] focus:ring-[#38e0c4]" id="terms" name="terms" type="checkbox" />
        <label className="text-sm text-slate-600 font-medium" htmlFor="terms">
          I agree to the <Link className="text-[#38e0c4] font-bold hover:underline" href="/">Terms & Conditions</Link> and the{" "}
          <Link className="text-[#38e0c4] font-bold hover:underline" href="/">Privacy Policy</Link>.
        </label>
      </div>

      <button className="w-full bg-[#38e0c4] text-slate-900 font-black text-lg py-4 rounded-full shadow-lg shadow-[#38e0c4]/20 hover:shadow-[#38e0c4]/40 hover:-translate-y-0.5 transition-all disabled:opacity-70" disabled={isSubmitting} type="submit">
        {isSubmitting ? "Creating..." : "Create Account"}
      </button>

      {status ? <p className="text-sm font-medium text-slate-600">{status}</p> : null}

      <p className="mt-8 text-center text-sm font-medium text-slate-500">
        Already have an account?{" "}
        <Link className="text-[#38e0c4] font-bold hover:underline" href="/account/login">
          Log In
        </Link>
      </p>
    </form>
  );
}
