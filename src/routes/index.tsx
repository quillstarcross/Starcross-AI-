import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState, useEffect } from "react";
import { submitWaitlist } from "~/lib/waitlist";
import { useAuth } from "~/lib/auth-context";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh overflow-x-hidden">
      <Nav />
      <Hero />
      <Logos />
      <HowItWorks />
      <Features />
      <Testimonial />
      <Pricing />
      <Waitlist />
      <Footer />
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Navigation — simple, confident, understated
   ═══════════════════════════════════════════════════ */

function Nav() {
  const { user, loading } = useAuth();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-subtle border-b border-gray-200/50 dark:border-white/5"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            D
          </div>
          <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
            Docket
          </span>
        </Link>

        <nav className="hidden items-center gap-8 sm:flex">
          <a
            href="#how-it-works"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            How it works
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {loading ? (
            <div className="h-9 w-20 animate-pulse rounded-lg bg-gray-200 dark:bg-gray-800" />
          ) : user ? (
            <>
              <Link
                to="/dashboard"
                className="hidden text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 sm:inline dark:text-gray-400 dark:hover:text-white"
              >
                Dashboard
              </Link>
              <Link
                to="/meetings/new"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-indigo-500 active:scale-[0.98]"
              >
                New Meeting
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 sm:inline dark:text-gray-400 dark:hover:text-white"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-indigo-500 active:scale-[0.98]"
              >
                Get started
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

/* ═══════════════════════════════════════════════════
   Hero — dark, bold, split layout with product mockup
   ═══════════════════════════════════════════════════ */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-gray-950 pb-20 pt-28 sm:pb-32 sm:pt-44">
      {/* Subtle radial gradient behind content */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% -20%, rgba(99,102,241,0.15), transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:gap-20">
          {/* Left: text content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Small label */}
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/10 px-4 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-400" />
              </span>
              <span className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                Now in beta
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-5xl font-extrabold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-7xl xl:text-7xl">
              Your meetings,
              <br />
              <span className="text-gradient-static">documented</span>
              {" "}automatically.
            </h1>

            {/* Subtitle */}
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-gray-400 sm:text-xl lg:mx-0">
              Docket is an AI agent that joins your calls, captures every
              decision, and delivers polished minutes with action items — before
              you even check your inbox.
            </p>

            {/* CTA + social proof inline */}
            <div className="mt-10 flex flex-col items-center gap-6 sm:flex-row lg:items-start">
              <a
                href="#waitlist"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-gray-900 shadow-sm transition-all hover:bg-gray-100 active:scale-[0.98]"
              >
                Get early access
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M5 12h14M12 5l7 7-7 7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                  />
                </svg>
              </a>

              {/* Inline social proof */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {["#6366f1", "#8b5cf6", "#a855f7", "#ec4899"].map(
                    (color, i) => (
                      <div
                        key={i}
                        className="flex h-8 w-8 items-center justify-center rounded-full ring-2 ring-gray-950"
                        style={{ background: color }}
                      >
                        <span className="text-[10px] font-bold text-white">
                          {["S", "P", "M", "A"][i]}
                        </span>
                      </div>
                    ),
                  )}
                </div>
                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-300">200+</span>{" "}
                  teams already on Docket
                </p>
              </div>
            </div>

            {/* Stats row */}
            <div className="mt-16 grid grid-cols-3 gap-8 border-t border-white/10 pt-10">
              {[
                { value: "10k+", label: "Meetings captured" },
                { value: "98%", label: "Action item accuracy" },
                { value: "2 min", label: "Average delivery time" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-xs text-gray-500">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product mockup — meeting detail */}
          <div className="hidden flex-1 lg:block">
            <MeetingDetailMock />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Hero Product Mockup: Meeting Detail ────────── */

function MeetingDetailMock() {
  return (
    <div className="relative mx-auto max-w-lg">
      {/* Soft glow behind card */}
      <div className="absolute -inset-6 rounded-3xl bg-gradient-to-br from-indigo-500/20 via-purple-500/15 to-fuchsia-500/10 blur-3xl" />

      <div className="relative rounded-2xl border border-gray-800 bg-gray-900 card-shadow-lg overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 border-b border-gray-800 px-4 py-2.5">
          <div className="flex gap-1.5">
            <div className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-yellow-500/80" />
            <div className="h-2.5 w-2.5 rounded-full bg-green-500/80" />
          </div>
          <div className="ml-3 flex-1 text-center text-[11px] text-gray-500">
            Q4 Planning Review — Docket
          </div>
        </div>

        {/* Header */}
        <div className="border-b border-gray-800 px-5 py-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-base font-bold text-white">
                  Q4 Planning Review
                </h3>
                <span className="rounded-full bg-green-500/10 px-2 py-0.5 text-[10px] font-semibold text-green-400">
                  Completed
                </span>
              </div>
              <div className="mt-2 flex items-center gap-4 text-[11px] text-gray-500">
                <span>Oct 25, 2026</span>
                <span>45 min</span>
                <span>4 attendees</span>
              </div>
            </div>
            <div className="rounded-lg border border-gray-700 px-2.5 py-1.5">
              <svg
                className="h-3.5 w-3.5 text-gray-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Participants */}
        <div className="border-b border-gray-800 px-5 py-3">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
            Participants
          </h4>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {["Sarah Chen", "Marcus Lee", "Jordan Park", "Alex Rivera"].map(
              (name) => (
                <span
                  key={name}
                  className="inline-flex items-center gap-1 rounded-full bg-gray-800 px-2.5 py-1 text-[11px] font-medium text-gray-300"
                >
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[9px] font-bold text-white">
                    {name.charAt(0)}
                  </span>
                  {name}
                </span>
              ),
            )}
          </div>
        </div>

        {/* Action Items */}
        <div className="px-5 py-4">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
            Action Items
          </h4>
          <div className="mt-3 space-y-2.5">
            {[
              { task: "Draft Q4 budget proposal", owner: "Sarah Chen", pri: "high" },
              { task: "Schedule engineering follow-up", owner: "Marcus Lee", pri: "medium" },
              { task: "Update client roadmap deck", owner: "Jordan Park", pri: "low" },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-2.5 rounded-lg border border-gray-800 p-2.5"
              >
                <div className="mt-0.5 h-3.5 w-3.5 rounded border border-gray-600 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-medium text-gray-200">
                    {item.task}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <span className="text-[10px] text-gray-500">
                      {item.owner}
                    </span>
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold ${
                        item.pri === "high"
                          ? "bg-red-500/10 text-red-400"
                          : item.pri === "low"
                            ? "bg-gray-700 text-gray-400"
                            : "bg-yellow-500/10 text-yellow-400"
                      }`}
                    >
                      {item.pri}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Minutes preview */}
        <div className="border-t border-gray-800 px-5 py-4">
          <h4 className="text-[11px] font-semibold uppercase tracking-wider text-gray-500">
            Minutes
          </h4>
          <div className="mt-3 space-y-2">
            <div className="h-1.5 w-full rounded-full bg-gray-800" />
            <div className="h-1.5 w-5/6 rounded-full bg-gray-800" />
            <div className="h-1.5 w-4/6 rounded-full bg-gray-800" />
            <div className="h-1.5 w-3/6 rounded-full bg-gray-800" />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Logos — subtle, confident brand bar
   ═══════════════════════════════════════════════════ */

function Logos() {
  return (
    <section className="border-b border-gray-100 bg-white py-10 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-wrap items-center justify-center gap-x-16 gap-y-6">
          {["Stratos", "Pioneer", "Meridian", "Atlas", "Craft"].map(
            (name, i) => (
              <div
                key={name}
                className="flex items-center gap-3 text-sm font-semibold text-gray-300 dark:text-gray-600"
              >
                <div
                  className="flex h-8 w-8 items-center justify-center rounded-lg opacity-50"
                  style={{
                    background: [
                      "linear-gradient(135deg, #6366f1, #4f46e5)",
                      "linear-gradient(135deg, #a855f7, #7c3aed)",
                      "linear-gradient(135deg, #8b5cf6, #6d28d9)",
                      "linear-gradient(135deg, #6366f1, #3b82f6)",
                      "linear-gradient(135deg, #ec4899, #db2777)",
                    ][i],
                  }}
                >
                  <span className="text-xs font-bold text-white">
                    {name.charAt(0)}
                  </span>
                </div>
                {name}
              </div>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   How It Works — visual, product mockups, three columns
   ═══════════════════════════════════════════════════ */

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative py-24 sm:py-32 bg-white dark:bg-gray-950"
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-400">
            How it works
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-5xl dark:text-white">
            From calendar invite to
            <br />
            <span className="text-gradient-static">polished minutes</span> in
            three steps.
          </h2>
        </div>

        {/* Three step columns with mockups */}
        <div className="mt-20 grid gap-10 lg:grid-cols-3">
          {/* Step 1: Connect Calendar */}
          <div className="group">
            <CalendarMock />
            <div className="mt-6 flex items-start gap-4">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-indigo-100 text-sm font-bold text-indigo-600 dark:bg-indigo-900/60 dark:text-indigo-400">
                1
              </span>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Connect your calendar
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  Link Google or Microsoft Calendar in one click. Docket
                  automatically discovers your meetings and joins at the
                  scheduled time.
                </p>
              </div>
            </div>
          </div>

          {/* Step 2: Docket Joins */}
          <div className="group">
            <JoiningMock />
            <div className="mt-6 flex items-start gap-4">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-purple-100 text-sm font-bold text-purple-600 dark:bg-purple-900/60 dark:text-purple-400">
                2
              </span>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Docket joins and listens
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  At meeting time, Docket joins Zoom, Meet, or Teams
                  automatically. It captures every decision and tracks who said
                  what.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3: Minutes Delivered */}
          <div className="group">
            <DeliveryMock />
            <div className="mt-6 flex items-start gap-4">
              <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-fuchsia-100 text-sm font-bold text-fuchsia-600 dark:bg-fuchsia-900/60 dark:text-fuchsia-400">
                3
              </span>
              <div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                  Minutes arrive in your inbox
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                  Within minutes, all attendees receive polished, structured
                  notes with action items and owners. Ready to forward to
                  stakeholders.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Step 1 Mock: Calendar ──────────────────────── */

function CalendarMock() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white card-shadow dark:border-gray-800 dark:bg-gray-900">
      {/* Calendar header */}
      <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3 dark:border-gray-800">
        <span className="text-sm font-semibold text-gray-900 dark:text-white">
          October 2026
        </span>
        <div className="flex gap-1">
          <svg
            className="h-4 w-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M15 19l-7-7 7-7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
            />
          </svg>
          <svg
            className="h-4 w-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              d="M9 5l7 7-7 7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
            />
          </svg>
        </div>
      </div>
      {/* Day grid */}
      <div className="grid grid-cols-7 gap-px bg-gray-100 text-center dark:bg-gray-800">
        {["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"].map((d) => (
          <div
            key={d}
            className="bg-white py-1.5 text-[10px] font-semibold text-gray-400 dark:bg-gray-900"
          >
            {d}
          </div>
        ))}
        {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => {
          const hasEvent = [12, 15, 19, 25].includes(day);
          return (
            <div
              key={day}
              className={`relative bg-white py-1.5 text-xs dark:bg-gray-900 ${
                day === 25
                  ? "font-bold text-indigo-600 dark:text-indigo-400"
                  : "text-gray-600 dark:text-gray-400"
              }`}
            >
              {day}
              {hasEvent && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 h-1 w-1 rounded-full bg-indigo-500" />
              )}
            </div>
          );
        })}
      </div>
      {/* Connected badge */}
      <div className="flex items-center gap-2 border-t border-gray-100 px-4 py-2.5 dark:border-gray-800">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400">
          Google Calendar connected
        </span>
      </div>
    </div>
  );
}

/* ─── Step 2 Mock: Docket Joining ────────────────── */

function JoiningMock() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white card-shadow dark:border-gray-800 dark:bg-gray-900">
      {/* Zoom-like header */}
      <div className="flex items-center gap-3 border-b border-gray-100 px-4 py-2.5 dark:border-gray-800">
        <div className="flex gap-1.5">
          <div className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <div className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
          <div className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </div>
        <span className="text-[11px] font-medium text-gray-400">
          Q4 Planning Review · 4 participants
        </span>
      </div>
      {/* Transcript capture */}
      <div className="space-y-3 px-4 py-4">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[9px] font-bold text-indigo-600 dark:bg-indigo-900/60 dark:text-indigo-400">
            D
          </div>
          <div className="rounded-lg rounded-tl-sm bg-gray-50 px-3 py-2 dark:bg-gray-800">
            <p className="text-[11px] leading-relaxed text-gray-700 dark:text-gray-300">
              Alice proposes Q4 budget of $2.4M across three workstreams.
              Engineering needs 40% allocation.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[9px] font-bold text-indigo-600 dark:bg-indigo-900/60 dark:text-indigo-400">
            D
          </div>
          <div className="rounded-lg rounded-tl-sm bg-gray-50 px-3 py-2 dark:bg-gray-800">
            <p className="text-[11px] leading-relaxed text-gray-700 dark:text-gray-300">
              Bob commits to delivering updated roadmap by Nov 1. Sarah will
              draft budget proposal by Oct 30.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-gray-400">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
          Capturing live...
        </div>
      </div>
    </div>
  );
}

/* ─── Step 3 Mock: Delivery ──────────────────────── */

function DeliveryMock() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-gray-200 bg-white card-shadow dark:border-gray-800 dark:bg-gray-900">
      {/* Email header */}
      <div className="border-b border-gray-100 px-4 py-3 dark:border-gray-800">
        <div className="flex items-center gap-2.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-[9px] font-bold text-white">
            D
          </div>
          <div>
            <div className="text-[11px] font-semibold text-gray-900 dark:text-white">
              Docket Minutes
            </div>
            <div className="text-[10px] text-gray-400">
              to: team@stratos.co · Just now
            </div>
          </div>
        </div>
      </div>
      {/* Email body */}
      <div className="px-4 py-3">
        <p className="text-[11px] font-semibold text-gray-900 dark:text-white">
          Minutes: Q4 Planning Review
        </p>
        <div className="mt-2 space-y-2">
          <div className="rounded-lg border border-green-200 bg-green-50/50 px-3 py-2 dark:border-green-900 dark:bg-green-950/30">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-green-700 dark:text-green-400">
              Key Decision
            </p>
            <p className="mt-0.5 text-[11px] text-gray-700 dark:text-gray-300">
              Q4 budget set at $2.4M with 40% engineering allocation
            </p>
          </div>
          <div className="rounded-lg border border-amber-200 bg-amber-50/50 px-3 py-2 dark:border-amber-900 dark:bg-amber-950/30">
            <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
              Action Items
            </p>
            <ul className="mt-1 space-y-0.5 text-[11px] text-gray-700 dark:text-gray-300">
              <li>· Sarah: Draft Q4 budget by Oct 30</li>
              <li>· Bob: Updated roadmap by Nov 1</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Features — numbered, bold, two-column layout
   ═══════════════════════════════════════════════════ */

const features = [
  {
    num: "01",
    title: "Joins every major platform",
    body: "Zoom, Google Meet, Microsoft Teams — Docket works wherever your meetings happen. No plugins, no bots to configure.",
  },
  {
    num: "02",
    title: "Real-time transcription and capture",
    body: "Docket listens throughout the call, identifying decisions, questions, and commitments as they happen — not after the fact.",
  },
  {
    num: "03",
    title: "AI-structured minutes",
    body: "Raw transcription becomes polished, organized minutes with executive summaries, discussion highlights, and clear next steps.",
  },
  {
    num: "04",
    title: "Action items with owners and deadlines",
    body: "Every task gets an owner, a priority level, and a due date. No more 'who was supposed to do that?' after the meeting.",
  },
  {
    num: "05",
    title: "Instant email distribution",
    body: "Minutes land in every attendee's inbox within two minutes of the meeting ending. No one gets left off the thread.",
  },
  {
    num: "06",
    title: "Integrates with your stack",
    body: "Push action items to Slack, Notion, Linear, or any webhook endpoint. Minutes flow into your existing workflows automatically.",
  },
];

function Features() {
  return (
    <section
      id="features"
      className="relative py-24 sm:py-32 bg-gray-50/50 dark:bg-gray-900/50"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-400">
            Features
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Everything built for{" "}
            <span className="text-gradient-static">teams that ship</span>
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Docket handles the full meeting lifecycle so your team can focus on
            the work that matters.
          </p>
        </div>

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 sm:grid-cols-2 lg:grid-cols-3 dark:border-gray-800 dark:bg-gray-800">
          {features.map((f) => (
            <div
              key={f.num}
              className="group bg-white p-8 transition-colors hover:bg-gray-50/50 dark:bg-gray-950 dark:hover:bg-gray-900/80"
            >
              <span className="text-xs font-bold text-indigo-500 dark:text-indigo-400">
                {f.num}
              </span>
              <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-white">
                {f.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                {f.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   Testimonial — dark gradient, refined
   ═══════════════════════════════════════════════════ */

function Testimonial() {
  return (
    <section className="relative overflow-hidden bg-gray-950 py-24 sm:py-32">
      {/* Subtle radial gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(99,102,241,0.08), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="inline-flex gap-1 mb-10">
          {[1, 2, 3, 4, 5].map((i) => (
            <svg
              key={i}
              className="h-5 w-5 text-indigo-400"
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        <blockquote>
          <p className="text-2xl font-medium leading-relaxed text-white sm:text-3xl lg:text-4xl">
            "Docket transformed how our consulting team captures client
            commitments. What used to take hours of writing and editing now
            happens automatically. Our clients consistently remark on the
            quality and speed of our follow-up."
          </p>
        </blockquote>

        <div className="mt-10 flex items-center justify-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-sm font-bold text-white ring-1 ring-white/20">
            R
          </div>
          <div className="text-left">
            <div className="text-sm font-semibold text-white">Rachel Kim</div>
            <div className="text-xs text-gray-400">
              Managing Partner, Stratos Consulting
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   Pricing — clean three-column grid
   ═══════════════════════════════════════════════════ */

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/user/month",
    desc: "For small teams getting started with AI meeting notes.",
    features: [
      "Up to 5 users",
      "Auto-join Zoom, Meet & Teams",
      "AI-generated minutes",
      "Action item extraction",
      "Email distribution",
    ],
    cta: "Get started",
  },
  {
    name: "Team",
    price: "$199",
    period: "/month",
    desc: "For growing teams that need integrations and scale.",
    features: [
      "Up to 10 users",
      "Everything in Starter",
      "CRM integrations",
      "Webhook integrations",
      "Priority support",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Business",
    price: "Custom",
    period: "",
    desc: "For organizations with enterprise requirements.",
    features: [
      "Unlimited users",
      "Everything in Team",
      "SSO / SAML",
      "Dedicated AI fine-tuning",
      "Account manager",
    ],
    cta: "Contact sales",
  },
];

function Pricing() {
  return (
    <section id="pricing" className="relative bg-white py-24 sm:py-32 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500 dark:text-indigo-400">
            Pricing
          </p>
          <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl dark:text-white">
            Simple,{" "}
            <span className="text-gradient-static">transparent</span> pricing
          </h2>
          <p className="mt-4 text-lg text-gray-500 dark:text-gray-400">
            Start small and scale. No hidden fees, no surprises.
          </p>
        </div>

        <div className="mt-20 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all ${
                plan.featured
                  ? "border-indigo-200 bg-indigo-50/30 shadow-lg dark:border-indigo-800 dark:bg-indigo-950/20"
                  : "border-gray-200 bg-white hover:border-gray-300 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-gray-700"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-[11px] font-bold text-white">
                  Most popular
                </span>
              )}
              <h3
                className={`text-lg font-bold ${
                  plan.featured
                    ? "text-indigo-700 dark:text-indigo-300"
                    : "text-gray-900 dark:text-white"
                }`}
              >
                {plan.name}
              </h3>
              <div className="mt-5 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm text-gray-400 dark:text-gray-500">
                    {plan.period}
                  </span>
                )}
              </div>
              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                {plan.desc}
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm text-gray-600 dark:text-gray-300">
                    <svg
                      className="h-4 w-4 flex-shrink-0 text-indigo-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M5 13l4 4L19 7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                      />
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#waitlist"
                className={`mt-10 inline-flex items-center justify-center rounded-lg px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                  plan.featured
                    ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-sm"
                    : "border border-gray-200 text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-800"
                }`}
              >
                {plan.cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   Waitlist — dark bookend
   ═══════════════════════════════════════════════════ */

function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submitWaitlistFn = useServerFn(submitWaitlist);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError("");

    try {
      const result = await submitWaitlistFn({ email: email.trim() });
      if (result.error) {
        throw new Error(result.error);
      }
      setSubmitted(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="relative overflow-hidden bg-gray-950 py-24 sm:py-32">
      {/* Subtle gradient accent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 100%, rgba(99,102,241,0.12), transparent)",
        }}
      />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-400">
          Get early access
        </p>
        <h2 className="mt-4 text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
          Ready to reclaim your meetings?
        </h2>
        <p className="mt-4 text-lg text-gray-400">
          Join the waitlist and be the first to know when Docket launches.
        </p>

        {submitted ? (
          <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-10 backdrop-blur-sm">
            <svg
              className="mx-auto h-12 w-12 text-indigo-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
              />
            </svg>
            <p className="mt-4 text-2xl font-bold text-white">
              You're on the list!
            </p>
            <p className="mt-2 text-gray-400">
              We'll keep you posted. Thanks for your interest in Docket.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-12 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 backdrop-blur-sm transition-all focus:border-indigo-500/50 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-sm font-semibold text-gray-900 transition-all hover:bg-gray-100 active:scale-[0.98] disabled:opacity-50"
            >
              {loading ? "Joining..." : "Join waitlist"}
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                />
              </svg>
            </button>
            {error && (
              <p className="mt-3 text-sm text-red-400">{error}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   Footer — clean, minimal
   ═══════════════════════════════════════════════════ */

function Footer() {
  const links = {
    Product: ["Features", "Pricing", "Integrations", "Changelog"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service"],
  };

  return (
    <footer className="border-t border-gray-100 bg-white py-16 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
                D
              </div>
              <span className="text-lg font-semibold tracking-tight text-gray-900 dark:text-white">
                Docket
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              AI-powered meeting minutes for teams that value clarity and
              accountability.
            </p>
          </div>
          {Object.entries(links).map(([cat, items]) => (
            <div key={cat}>
              <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-gray-900 dark:text-white">
                {cat}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {items.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 dark:border-gray-800 sm:flex-row">
          <p className="text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Docket. All rights reserved.
          </p>
          <a
            href="https://cto.new"
            className="text-sm text-gray-400 underline underline-offset-2 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
          >
            Built with cto.new
          </a>
        </div>
      </div>
    </footer>
  );
}
