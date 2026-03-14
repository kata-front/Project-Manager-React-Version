import type { FC } from "react";
import { Link } from "react-router-dom";

const inputStyles =
  "w-full rounded-xl border border-slate-700/80 bg-slate-950/70 px-4 py-3 text-sm text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20";

export const Signin: FC = () => {
  return (
    <main className="relative isolate flex h-[84vh] items-center justify-center overflow-hidden bg-linear-to-br from-slate-900 via-slate-950 to-blue-950 px-4 py-8">
      <div className="pointer-events-none absolute -left-24 top-[-3rem] h-64 w-64 rounded-full bg-cyan-500/25 blur-3xl animate-pulse" />
      <div className="pointer-events-none absolute -bottom-20 -right-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl animate-pulse [animation-delay:300ms]" />
      <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />

      <section className="relative z-10 w-full max-w-md rounded-2xl border border-white/15 bg-slate-900/85 p-7 shadow-2xl shadow-blue-950/60 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-cyan-950/40">
        <div className="mb-6 text-center">
          <p className="mb-3 inline-flex items-center rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1 text-xs font-medium tracking-wide text-cyan-200">
            PROJECT MANAGER
          </p>
          <h1 className="text-2xl font-bold text-white">Sign in</h1>
          <p className="mt-2 text-sm text-slate-400">
            Continue where you left off and manage your tasks.
          </p>
        </div>

        <form className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="signin-email">
              Email
            </label>
            <input
              id="signin-email"
              className={inputStyles}
              type="email"
              placeholder="you@example.com"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-sm font-medium text-slate-200" htmlFor="signin-password">
                Password
              </label>
              <button
                type="button"
                className="text-xs text-cyan-300 transition-colors hover:text-cyan-200"
              >
                Forgot?
              </button>
            </div>
            <input
              id="signin-password"
              className={inputStyles}
              type="password"
              placeholder="Enter password"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-slate-300">
            <input
              type="checkbox"
              className="h-4 w-4 rounded border-slate-600 bg-slate-900 text-cyan-500 focus:ring-cyan-400/40"
            />
            Remember this device
          </label>

          <button
            type="button"
            className="w-full rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-900/35 transition-all duration-200 hover:-translate-y-0.5 hover:from-cyan-400 hover:to-blue-500"
          >
            Sign in
          </button>
        </form>

        <div className="my-5 flex items-center gap-3 text-xs text-slate-500">
          <span className="h-px flex-1 bg-slate-700/80" />
          or continue with
          <span className="h-px flex-1 bg-slate-700/80" />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            className="rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-cyan-400/50 hover:text-white"
          >
            Google
          </button>
          <button
            type="button"
            className="rounded-xl border border-slate-700/80 bg-slate-900/60 px-3 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-cyan-400/50 hover:text-white"
          >
            GitHub
          </button>
        </div>

        <p className="mt-6 text-center text-sm text-slate-400">
          New here?{" "}
          <Link className="font-semibold text-cyan-300 transition-colors hover:text-cyan-200" to="/signup">
            Create account
          </Link>
        </p>
      </section>
    </main>
  );
};
