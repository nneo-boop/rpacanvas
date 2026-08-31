"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";

function UserIcon() {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path d="M20 21a8 8 0 0 0-16 0M12 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <rect height="11" rx="2" stroke="currentColor" strokeWidth="1.8" width="15" x="4.5" y="10" />
      <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
      <path d="M12 15v2" stroke="currentColor" strokeLinecap="round" strokeWidth="1.8" />
    </svg>
  );
}

function EyeIcon({ open }: { open: boolean }) {
  return open ? (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10.7 10.7 0 0 1 12 4c5.2 0 8.8 4.6 9.7 7.1a1.9 1.9 0 0 1 0 1.3 13.2 13.2 0 0 1-3 4.4M6.3 6.3a13.4 13.4 0 0 0-4 4.8 1.9 1.9 0 0 0 0 1.3C3.2 14.9 6.8 19.5 12 19.5c.9 0 1.8-.2 2.6-.5" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
    </svg>
  ) : (
    <svg aria-hidden="true" className="size-5" fill="none" viewBox="0 0 24 24">
      <path d="M2.3 12.6a1.9 1.9 0 0 1 0-1.3C3.2 8.8 6.8 4.2 12 4.2s8.8 4.6 9.7 7.1a1.9 1.9 0 0 1 0 1.3c-.9 2.5-4.5 7.1-9.7 7.1s-8.8-4.6-9.7-7.1Z" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.1" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" className="size-4" fill="none" viewBox="0 0 24 24">
      <path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
    </svg>
  );
}

export default function Home() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/dashboard");
  }

  return (
    <main className="rpa-grid-dot-background relative isolate flex min-h-screen items-center justify-center overflow-hidden px-5 py-10 font-sans sm:px-8">
      <section aria-labelledby="sign-in-title" className="relative z-10 w-full max-w-[472px]">
        <header className="mb-6 text-center">
          <Image
            alt="Rise Preparatory Academy"
            className="mx-auto h-auto w-[204px] brightness-0 invert"
            height={62}
            priority
            src="/slazzer-preview-u8tbq.png"
            width={204}
          />
        </header>

        <div className="rounded-[24px] border border-white/70 bg-white px-6 py-8 shadow-[0_32px_80px_rgba(1,12,31,0.38),0_4px_16px_rgba(1,12,31,0.18)] sm:px-10 sm:py-10">
          <div className="mb-8 text-center">
            <h1 id="sign-in-title" className="text-[28px] font-semibold tracking-[-0.035em] text-slate-900 sm:text-[30px]">Student Sign-In</h1>
            <p className="mt-2 text-sm leading-6 text-slate-500">Sign in to continue to your learning dashboard.</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700" htmlFor="rpa-id">RPA ID</label>
              <div className="group relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex w-12 items-center justify-center text-slate-400 transition-colors group-focus-within:text-[#2563eb]"><UserIcon /></span>
                <input autoComplete="username" className="h-13 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-4 text-[15px] text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2563eb] focus:ring-4 focus:ring-blue-100" id="rpa-id" name="rpaId" placeholder="Enter your RPA ID" required type="text" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-4">
                <label className="block text-sm font-medium text-slate-700" htmlFor="password">Password</label>
                <a className="text-xs font-medium text-[#2563eb] transition-colors hover:text-blue-800 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" href="#forgot-password">Forgot Password?</a>
              </div>
              <div className="group relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex w-12 items-center justify-center text-slate-400 transition-colors group-focus-within:text-[#2563eb]"><LockIcon /></span>
                <input autoComplete="current-password" className="h-13 w-full rounded-xl border border-slate-200 bg-white pl-12 pr-12 text-[15px] text-slate-900 outline-none transition duration-200 placeholder:text-slate-400 hover:border-slate-300 focus:border-[#2563eb] focus:ring-4 focus:ring-blue-100" id="password" name="password" placeholder="Enter your password" required type={showPassword ? "text" : "password"} />
                <button aria-label={showPassword ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-slate-400 transition-colors hover:text-slate-600 focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#2563eb]" onClick={() => setShowPassword((current) => !current)} type="button"><EyeIcon open={showPassword} /></button>
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-0.5 sm:flex-row sm:items-center sm:justify-between">
              <label className="group flex w-fit cursor-pointer items-center gap-2.5 text-sm font-medium text-slate-600">
                <input className="peer sr-only" name="remember" type="checkbox" />
                <span className="grid size-5 place-items-center rounded-[6px] border border-slate-300 bg-white text-white transition-colors peer-checked:border-[#2563eb] peer-checked:bg-[#2563eb] peer-focus-visible:ring-4 peer-focus-visible:ring-blue-100"><svg aria-hidden="true" className="size-3.5 opacity-0 transition-opacity peer-checked:opacity-100" fill="none" viewBox="0 0 16 16"><path d="m3 8 3 3 7-7" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" /></svg></span>
                Remember me
              </label>
              <a className="inline-flex items-center gap-1 text-sm font-medium text-[#2563eb] transition-colors hover:text-blue-800 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" href="#easy-sign-in">Set up Easy Sign In <ArrowIcon /></a>
            </div>

            <button className="mt-1 flex h-13 w-full items-center justify-center rounded-xl bg-[#2563eb] px-5 text-[15px] font-semibold text-white shadow-[0_10px_18px_rgba(37,99,235,0.24)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#1d4ed8] hover:shadow-[0_14px_24px_rgba(37,99,235,0.3)] active:translate-y-0 active:bg-[#1e40af] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" type="submit">Sign In</button>
          </form>

          <div className="mt-8 border-t border-slate-100 pt-6 text-center">
            <a className="inline-flex items-center gap-1 text-sm font-medium text-slate-600 transition-colors hover:text-[#2563eb] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563eb]" href="#parent-teacher-sign-in">Parent / Teacher Sign-In <ArrowIcon /></a>
          </div>
        </div>

        <footer className="mt-6 text-center text-xs text-blue-100/75">© 2018–2026 Rise Preparatory Academy. All rights reserved.</footer>
      </section>
    </main>
  );
}
