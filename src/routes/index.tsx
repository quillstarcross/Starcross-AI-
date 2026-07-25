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
      <SocialProof />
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
   Navigation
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
          ? "glass border-b border-white/20 shadow-sm"
          : "bg-transparent border-b border-transparent"
      } dark:border-white/5`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all group-hover:scale-105 group-hover:shadow-indigo-500/40">
            D
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            Docket
          </span>
        </Link>

        <nav className="hidden items-center gap-1 sm:flex">
          <a
            href="#how-it-works"
            className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5"
          >
            How it works
          </a>
          <a
            href="#features"
            className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5"
          >
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-3">
          {loading ? (
            <div className="h-9 w-24 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />
          ) : user ? (
            <>
              <Link
                to="/dashboard"
                className="hidden sm:inline-flex rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Dashboard
              </Link>
              <Link
                to="/meetings/new"
                className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-105 active:scale-95"
              >
                New Meeting
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="hidden sm:inline-flex rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-105 active:scale-95"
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
   Hero Section
   ═══════════════════════════════════════════════════ */

function Hero() {
  return (
    <section className="relative isolate min-h-dvh flex items-center overflow-hidden">
      {/* Animated gradient background */}
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-950 dark:to-indigo-950"
        style={{
          backgroundSize: "400% 400%",
          animation: "gradient-shift 15s ease-in-out infinite alternate",
        }}
      />

      {/* Animated grid overlay */}
      <div
        className="absolute inset-0 -z-10 bg-grid-pattern animate-grid-pulse"
      />

      {/* Glow orbs */}
      <div
        className="hero-glow -top-20 -right-20 h-[600px] w-[600px] bg-indigo-400/25 dark:bg-indigo-600/20"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="hero-glow -bottom-40 -left-40 h-[500px] w-[500px] bg-purple-400/25 dark:bg-purple-600/20"
        style={{ animationDelay: "3s" }}
      />
      <div
        className="hero-glow top-1/2 left-1/3 h-[400px] w-[400px] bg-fuchsia-300/20 dark:bg-fuchsia-600/15"
        style={{ animationDelay: "5s" }}
      />

      <div className="mx-auto w-full max-w-7xl px-6 pt-28 pb-20 sm:pt-36 sm:pb-28">
        <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center lg:gap-12">
          {/* Left: text content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Badge */}
            <div
              className="mx-auto lg:mx-0 mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/80 px-4 py-2 text-sm font-medium text-indigo-700 backdrop-blur-sm dark:border-indigo-800/50 dark:bg-indigo-950/60 dark:text-indigo-300 animate-fade-in-down"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-500" />
              </span>
              AI-powered meeting minutes — now in beta
            </div>

            {/* Heading */}
            <h1 className="text-5xl font-extrabold leading-[1.08] tracking-tight text-gray-900 sm:text-7xl lg:text-7xl xl:text-8xl dark:text-white">
              <span className="animate-fade-in" style={{ animationDelay: "0.1s" }}>
                Meetings
              </span>
              <br />
              <span className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
                shouldn't need a{" "}
              </span>
              <span
                className="text-gradient animate-fade-in"
                style={{ animationDelay: "0.3s" }}
              >
                note-taker
              </span>
            </h1>

            {/* Subtitle */}
            <p
              className="mt-8 max-w-xl mx-auto lg:mx-0 text-lg leading-relaxed text-gray-500 sm:text-xl dark:text-gray-400 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              Docket is an AI agent that joins your Zoom, Meet, or Teams calls,
              captures decisions in real time, and sends polished minutes with
              clear action items — so your team stays aligned without lifting a
              finger.
            </p>

            {/* CTA buttons */}
            <div
              className="mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start animate-fade-in-up"
              style={{ animationDelay: "0.5s" }}
            >
              <a
                href="#waitlist"
                className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-105 active:scale-95"
              >
                Get early access
                <svg
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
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
              <a
                href="#how-it-works"
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-8 py-4 text-base font-semibold text-gray-700 backdrop-blur-sm transition-all hover:bg-white hover:border-gray-300 hover:shadow-lg active:scale-95 dark:border-gray-700 dark:bg-gray-900/80 dark:text-gray-300 dark:hover:bg-gray-900"
              >
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
                    fill="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                  />
                  <path
                    d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                  />
                </svg>
                See how it works
              </a>
            </div>
          </div>

          {/* Right: Mock UI card */}
          <div
            className="flex-1 animate-slide-in-right hidden lg:block"
            style={{ animationDelay: "0.3s" }}
          >
            <MockMinutesCard />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Mock Minutes Card ──────────────────────────── */

function MockMinutesCard() {
  return (
    <div className="relative mx-auto max-w-md">
      {/* Card glow */}
      <div className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-400/20 via-purple-400/20 to-fuchsia-400/20 blur-2xl" />

      {/* Card */}
      <div className="relative glass-card rounded-2xl p-6 shadow-2xl">
        {/* Header bar */}
        <div className="flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700/50">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 text-xs font-bold text-white shadow-md">
            D
          </div>
          <div>
            <div className="text-sm font-bold text-gray-900 dark:text-white">
              Docket Minutes
            </div>
            <div className="text-xs text-gray-400">Just now</div>
          </div>
        </div>

        {/* Meeting info */}
        <div className="mt-4">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-950 dark:text-green-400">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Completed
            </span>
            <span className="text-xs text-gray-400">Client Strategy Call</span>
          </div>
          <h3 className="mt-3 text-lg font-bold text-gray-900 dark:text-white">
            Q4 Planning Review
          </h3>
          <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
            <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
            </svg>
            45 min · 4 attendees
          </div>
        </div>

        {/* Summary */}
        <div className="mt-4 space-y-2.5">
          <div className="h-2 rounded-full bg-gray-200/70 dark:bg-gray-700/50 w-full" />
          <div className="h-2 rounded-full bg-gray-200/70 dark:bg-gray-700/50 w-5/6" />
          <div className="h-2 rounded-full bg-gray-200/70 dark:bg-gray-700/50 w-4/6" />
          <div className="h-2 rounded-full bg-gray-100/50 dark:bg-gray-800/50 w-3/6" />
        </div>

        {/* Action items */}
        <div className="mt-5 space-y-2">
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-400">
            Action Items
          </div>
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-800 dark:text-gray-200">
                Draft Q4 budget proposal
              </div>
              <div className="text-xs text-gray-400">
                Sarah Chen · Oct 25
              </div>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <div className="mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400">
              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-gray-800 dark:text-gray-200">
                Schedule follow-up with engineering
              </div>
              <div className="text-xs text-gray-400">
                Marcus Lee · Oct 22
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-5 flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700/50">
          <div className="flex -space-x-1.5">
            <div className="h-6 w-6 rounded-full bg-indigo-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-indigo-600">S</div>
            <div className="h-6 w-6 rounded-full bg-purple-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-purple-600">M</div>
            <div className="h-6 w-6 rounded-full bg-fuchsia-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-fuchsia-600">J</div>
            <div className="h-6 w-6 rounded-full bg-gray-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-gray-500">+1</div>
          </div>
          <span className="text-xs text-gray-400">
            Sent to all attendees
          </span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Social Proof
   ═══════════════════════════════════════════════════ */

function SocialProof() {
  const logos = [
    { name: "Stratos", letter: "S", color: "from-indigo-500 to-blue-600" },
    { name: "Pioneer", letter: "P", color: "from-purple-500 to-fuchsia-600" },
    { name: "Meridian", letter: "M", color: "from-violet-500 to-purple-600" },
    { name: "Atlas", letter: "A", color: "from-blue-500 to-cyan-600" },
    { name: "Craft", letter: "C", color: "from-fuchsia-500 to-pink-600" },
  ];

  return (
    <section className="border-y border-gray-100 bg-white/50 py-12 dark:border-gray-800 dark:bg-gray-950/50">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500">
          Trusted by consulting teams at
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {logos.map((logo) => (
            <div key={logo.name} className="flex items-center gap-3 group">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${logo.color} text-sm font-bold text-white shadow-md transition-all group-hover:scale-110 group-hover:shadow-lg`}
              >
                {logo.letter}
              </div>
              <span className="text-sm font-semibold text-gray-400 transition-colors group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300">
                {logo.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   How It Works
   ═══════════════════════════════════════════════════ */

const steps = [
  {
    number: "01",
    title: "Connect your calendar",
    description:
      "Link your Google or Microsoft calendar with one click. Docket reads your meeting schedule and knows exactly which calls to join.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Docket joins your meetings",
    description:
      "At the scheduled time, Docket automatically joins via Zoom, Google Meet, or Teams. It listens, captures key points, and tracks decisions.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Get polished minutes instantly",
    description:
      "Minutes after the meeting ends, attendees receive clean, organized notes with action items and owners — ready to forward to stakeholders.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-white dark:bg-gray-950" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Section header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 text-sm font-semibold text-indigo-700 backdrop-blur-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M13 10V3L4 14h7v7l9-11h-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
            </svg>
            How it works
          </span>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
            Three steps to{" "}
            <span className="text-gradient">meeting clarity</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400">
            Set it up once. Docket handles the rest — from calendar to inbox.
          </p>
        </div>

        {/* Steps with timeline */}
        <div className="mt-20">
          {/* Desktop timeline */}
          <div className="relative hidden lg:block">
            <div className="timeline-line absolute left-1/2 top-0 h-full -translate-x-1/2" />
            {steps.map((step, i) => (
              <StepRow key={step.number} step={step} index={i} />
            ))}
          </div>

          {/* Mobile stack */}
          <div className="flex flex-col gap-8 lg:hidden">
            {steps.map((step, i) => (
              <MobileStep key={step.number} step={step} index={i} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StepRow({ step, index }: { step: (typeof steps)[number]; index: number }) {
  const isRight = index % 2 === 1;
  return (
    <div className={`relative flex items-center ${isRight ? "flex-row-reverse" : ""} mb-16 last:mb-0`}>
      {/* Content card */}
      <div className={`w-[42%] ${isRight ? "text-right pr-16" : "pl-16"}`}>
        <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]">
          <div className={`flex items-center gap-4 ${isRight ? "flex-row-reverse" : ""}`}>
            <span className="text-6xl font-black text-indigo-100/80 dark:text-indigo-950 select-none">
              {step.number}
            </span>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25">
              {step.icon}
            </div>
          </div>
          <h3 className={`mt-5 text-xl font-bold text-gray-900 dark:text-white ${isRight ? "text-right" : ""}`}>
            {step.title}
          </h3>
          <p className={`mt-2 text-gray-500 dark:text-gray-400 leading-relaxed ${isRight ? "text-right" : ""}`}>
            {step.description}
          </p>
        </div>
      </div>

      {/* Timeline dot */}
      <div className="timeline-dot absolute left-1/2 -translate-x-1/2" />

      {/* Empty spacer */}
      <div className="w-[42%]" />
    </div>
  );
}

function MobileStep({ step, index }: { step: (typeof steps)[number]; index: number }) {
  return (
    <div className="glass-card rounded-2xl p-6 relative">
      <div className="flex items-start gap-5">
        {/* Step circle with connector */}
        <div className="relative flex flex-col items-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 z-10">
            {step.icon}
          </div>
          {index < steps.length - 1 && (
            <div className="w-0.5 h-10 bg-gradient-to-b from-indigo-400 to-transparent mt-2" />
          )}
        </div>
        <div className="flex-1 pt-1">
          <span className="text-sm font-bold text-indigo-500 dark:text-indigo-400">
            Step {step.number}
          </span>
          <h3 className="mt-1 text-xl font-bold text-gray-900 dark:text-white">
            {step.title}
          </h3>
          <p className="mt-2 text-gray-500 dark:text-gray-400 leading-relaxed">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   Features
   ═══════════════════════════════════════════════════ */

const features = [
  {
    title: "Auto-joins Zoom, Meet & Teams",
    description:
      "Docket connects to your calendar and joins meetings on any major platform. No invite links, no manual entry — just seamless attendance.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
        <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    title: "Real-time note capture",
    description:
      "Docket listens and transcribes throughout the meeting, capturing decisions, key discussion points, and important context as they happen.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M19.114 5.636a2 2 0 010 2.828l-9.9 9.9-4.243 1.414 1.414-4.242 9.9-9.9a2 2 0 012.828 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
        <path d="M16.5 6.5l2-2" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    title: "AI-generated minutes",
    description:
      "Raw notes become polished, structured minutes with executive summaries, discussion highlights, and clear next steps — no editing required.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    title: "Action item tracking",
    description:
      "Every decision and task becomes a tracked action item with an owner and deadline. Follow up without chasing down what was agreed.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    title: "Instant distribution",
    description:
      "Minutes are automatically emailed to all attendees within minutes of the meeting ending. No one misses a follow-up because they weren't CC'd.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
  {
    title: "CRM & webhook integrations",
    description:
      "Connect Docket to your CRM, Slack, Notion, or any webhook endpoint. Minutes and action items flow into your existing workflows automatically.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
      </svg>
    ),
  },
];

function Features() {
  return (
    <section id="features" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 bg-gradient-to-b from-white via-indigo-50/20 to-white dark:from-gray-950 dark:via-indigo-950/10 dark:to-gray-950" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 text-sm font-semibold text-indigo-700 backdrop-blur-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
            </svg>
            Features
          </span>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
            Everything you need to{" "}
            <span className="text-gradient">reclaim your meetings</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400">
            Docket handles the full meeting lifecycle — from joining to
            distributing — so your team can focus on the conversation.
          </p>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group glass-card rounded-2xl p-8 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20 transition-all group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-500/25 group-hover:ring-0">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-lg font-bold text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   Testimonial
   ═══════════════════════════════════════════════════ */

function Testimonial() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600" />
      <div className="absolute inset-0 bg-grid-pattern opacity-10" />

      <div className="relative mx-auto max-w-4xl px-6 text-center">
        <div className="inline-flex items-center gap-1 mb-8">
          {[1, 2, 3, 4, 5].map((i) => (
            <svg key={i} className="h-5 w-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>

        <blockquote className="text-2xl font-medium leading-relaxed text-white sm:text-3xl lg:text-4xl">
          "Docket has transformed how our consulting team captures client commitments.
          We used to spend hours writing up meeting notes — now it just happens.
          Our clients love the instant follow-ups with clear action items."
        </blockquote>

        <div className="mt-10 flex items-center justify-center gap-4">
          <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-white/30 to-white/10 ring-2 ring-white/20 flex items-center justify-center text-lg font-bold text-white">
            R
          </div>
          <div className="text-left">
            <div className="font-semibold text-white">Rachel Kim</div>
            <div className="text-sm text-indigo-200">Managing Partner, Stratos Consulting</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   Pricing
   ═══════════════════════════════════════════════════ */

const plans = [
  {
    name: "Starter",
    price: "$29",
    period: "/user/month",
    description: "Perfect for small teams getting started with AI meeting notes.",
    features: [
      "Up to 5 users",
      "Auto-join Zoom, Meet & Teams",
      "AI-generated meeting minutes",
      "Action item extraction",
      "Email distribution",
      "Standard support",
    ],
    cta: "Get started",
    featured: false,
  },
  {
    name: "Team",
    price: "$199",
    period: "/month",
    description: "For growing teams that need integrations and advanced features.",
    features: [
      "Up to 10 users",
      "Everything in Starter",
      "CRM integrations",
      "Webhook integrations",
      "Custom branding",
      "Priority support",
    ],
    cta: "Start free trial",
    featured: true,
  },
  {
    name: "Business",
    price: "Custom",
    period: "",
    description: "For organizations with enterprise-grade requirements.",
    features: [
      "Unlimited users",
      "Everything in Team",
      "SSO / SAML",
      "Dedicated AI fine-tuning",
      "Custom data retention",
      "Dedicated account manager",
    ],
    cta: "Contact sales",
    featured: false,
  },
];

function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-white dark:bg-gray-950" />

      <div className="relative mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 text-sm font-semibold text-indigo-700 backdrop-blur-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
            </svg>
            Pricing
          </span>
          <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white">
            Simple,{" "}
            <span className="text-gradient">transparent pricing</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400">
            Start small and scale as your team grows. No hidden fees, no surprises.
          </p>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl p-8 transition-all duration-300 hover:scale-[1.02] ${
                plan.featured
                  ? "bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 text-white shadow-2xl shadow-indigo-500/30 scale-[1.03] hover:scale-[1.05]"
                  : "glass-card hover:shadow-xl"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-white/20 backdrop-blur-sm px-5 py-1.5 text-xs font-bold text-white border border-white/30">
                  Most popular
                </span>
              )}

              <h3
                className={`text-lg font-bold ${
                  plan.featured ? "text-white" : "text-gray-900 dark:text-white"
                }`}
              >
                {plan.name}
              </h3>

              <div className="mt-5 flex items-baseline gap-1.5">
                <span
                  className={`text-5xl font-extrabold tracking-tight ${
                    plan.featured ? "text-white" : "text-gray-900 dark:text-white"
                  }`}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span
                    className={`text-sm ${
                      plan.featured ? "text-indigo-100" : "text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    {plan.period}
                  </span>
                )}
              </div>

              <p
                className={`mt-3 text-sm leading-relaxed ${
                  plan.featured ? "text-indigo-100" : "text-gray-500 dark:text-gray-400"
                }`}
              >
                {plan.description}
              </p>

              <ul className="mt-8 flex-1 space-y-3.5">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-sm">
                    <svg
                      className={`h-4 w-4 flex-shrink-0 ${
                        plan.featured ? "text-indigo-200" : "text-indigo-500"
                      }`}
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
                    <span
                      className={
                        plan.featured ? "text-indigo-50" : "text-gray-600 dark:text-gray-300"
                      }
                    >
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                className={`mt-10 inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold transition-all active:scale-95 ${
                  plan.featured
                    ? "bg-white text-indigo-700 shadow-lg hover:bg-indigo-50 hover:shadow-xl"
                    : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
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
   Waitlist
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
        err instanceof Error ? err.message : "Something went wrong. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="waitlist" className="relative py-24 sm:py-32 overflow-hidden">
      {/* Animated bg */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600" />
      <div
        className="absolute inset-0 bg-grid-pattern opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orbs */}
      <div className="absolute -top-40 -right-40 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-fuchsia-400/10 blur-3xl" />

      <div className="relative mx-auto max-w-2xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-white">
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} />
          </svg>
          Launching soon
        </span>

        <h2 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
          Get early access to Docket
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-indigo-100">
          Be the first to try Docket. Join the waitlist and we'll notify you when we launch.
        </p>

        {submitted ? (
          <div className="mt-12 rounded-2xl border border-white/20 bg-white/10 p-10 backdrop-blur-sm">
            <svg
              className="mx-auto h-14 w-14 text-indigo-200"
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
            <p className="mt-5 text-2xl font-bold text-white">You're on the list!</p>
            <p className="mt-2 text-indigo-100">
              We'll keep you posted on launch updates. Thanks for your interest in Docket.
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
              className="flex-1 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-white placeholder-indigo-200/70 backdrop-blur-sm transition-all focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-indigo-700 shadow-xl transition-all hover:bg-indigo-50 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            >
              {loading ? "Submitting..." : "Join the waitlist"}
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} />
              </svg>
            </button>
            {error && (
              <p className="mt-3 text-sm text-indigo-200">{error}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

/* ═══════════════════════════════════════════════════
   Footer
   ═══════════════════════════════════════════════════ */

function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "Changelog"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    Resources: ["Help Center", "API Docs", "Status", "Community"],
  };

  return (
    <footer className="relative border-t border-gray-100 bg-white py-20 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-6">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all group-hover:scale-105">
                D
              </div>
              <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
                Docket
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              AI-powered meeting minutes for consulting teams and agencies.
              Never lose a decision or drop a follow-up again.
            </p>
            <div className="mt-6 flex items-center gap-4">
              {["twitter", "linkedin", "github"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-400 transition-all hover:bg-indigo-50 hover:text-indigo-600 dark:bg-gray-800 dark:text-gray-500 dark:hover:bg-indigo-950 dark:hover:text-indigo-400"
                  aria-label={social}
                >
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.15em] text-gray-900 dark:text-white">
                {category}
              </h4>
              <ul className="mt-5 space-y-3">
                {links.map((link) => (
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

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 dark:border-gray-800 sm:flex-row">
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
