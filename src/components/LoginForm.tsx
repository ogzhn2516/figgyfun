"use client";

import { signIn } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";

type Props = {
  callbackUrl?: string;
  mode?: "admin" | "user";
};

export function LoginForm({ callbackUrl = "/account/orders", mode = "user" }: Props) {
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const res = await signIn("credentials", {
      email: String(formData.get("email") || ""),
      password: String(formData.get("password") || ""),
      redirect: true,
      callbackUrl,
    });

    if (res?.error) {
      setError("Invalid credentials");
    }
  }

  if (mode === "user") {
    return (
      <form className="space-y-6" onSubmit={onSubmit}>
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 ml-1" htmlFor="email">
            Email
          </label>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 notranslate" translate="no">
              mail
            </span>
            <input
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900"
              id="email"
              name="email"
              placeholder="Enter your email"
              required
              type="email"
            />
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between ml-1">
            <label className="text-sm font-semibold text-slate-700" htmlFor="password">
              Password
            </label>
            <Link className="text-xs font-bold text-primary hover:underline" href="/account/login">
              Forgot?
            </Link>
          </div>
          <div className="relative">
            <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 notranslate" translate="no">
              lock
            </span>
            <input
              className="w-full pl-12 pr-12 py-4 rounded-xl border border-slate-200 focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none text-slate-900"
              id="password"
              name="password"
              placeholder="Enter your password"
              required
              type={showPassword ? "text" : "password"}
            />
            <button className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-primary transition-colors" onClick={() => setShowPassword((v) => !v)} type="button">
              <span className="material-symbols-outlined notranslate" translate="no">
                {showPassword ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 ml-1">
          <input className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary" id="remember" name="remember" type="checkbox" />
          <label className="text-sm text-slate-600" htmlFor="remember">
            Remember me for 30 days
          </label>
        </div>

        <button className="w-full bg-primary text-white font-bold py-4 rounded-full shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-0.5 transition-all" type="submit">
          Login to My Account
        </button>
        {error ? <p className="text-sm text-red-600 font-medium">{error}</p> : null}
      </form>
    );
  }

  return (
    <form className="mt-8 space-y-6" onSubmit={onSubmit}>
      <div className="space-y-4">
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700 ml-1" htmlFor="email">
            Email Address
          </label>
          <div className="relative">
            <span
              className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 notranslate"
              translate="no"
            >
              mail
            </span>
            <input
              className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-4 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
              id="email"
              name="email"
              placeholder="admin@figgyfun.com"
              required
              type="email"
            />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-slate-700 ml-1" htmlFor="password">
            Password
          </label>
          <div className="relative flex items-center">
            <span className="material-symbols-outlined absolute left-4 text-slate-400 notranslate" translate="no">
              lock
            </span>
            <input
              className="h-14 w-full rounded-xl border border-slate-200 bg-slate-50 pl-12 pr-12 text-slate-900 placeholder:text-slate-400 focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all outline-none"
              id="password"
              name="password"
              placeholder="••••••••"
              required
              type={showPassword ? "text" : "password"}
            />
            <button
              className="absolute right-4 flex items-center text-slate-400 hover:text-slate-600"
              onClick={() => setShowPassword((v) => !v)}
              type="button"
            >
              <span className="material-symbols-outlined notranslate" translate="no">
                {showPassword ? "visibility_off" : "visibility"}
              </span>
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between px-1">
        <div className="flex items-center">
          <input className="h-5 w-5 rounded border-slate-300 text-primary focus:ring-primary" id="remember-me" name="remember-me" type="checkbox" />
          <label className="ml-2 block text-sm font-medium text-slate-600" htmlFor="remember-me">
            Remember me
          </label>
        </div>
        <div className="text-sm">
          <Link className="font-bold text-accent-cyan hover:text-accent-cyan/80 transition-colors" href="/account/login">
            Forgot Password?
          </Link>
        </div>
      </div>

      <div>
        <button
          className="group relative flex h-14 w-full items-center justify-center rounded-full bg-primary px-4 py-2 text-base font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary/90 focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all active:scale-[0.98]"
          type="submit"
        >
          <span className="absolute inset-y-0 left-0 flex items-center pl-6">
            <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform notranslate" translate="no">
              login
            </span>
          </span>
          Login to Dashboard
        </button>
        {error ? <p className="text-sm text-red-600 mt-3 font-medium">{error}</p> : null}
      </div>
    </form>
  );
}
