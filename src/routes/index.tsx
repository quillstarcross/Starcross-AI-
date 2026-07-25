import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { submitWaitlist } from "~/lib/waitlist";
import { useAuth } from "~/lib/auth-context";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="min-h-dvh">
      {/* Navigation */}
      <Nav />

      {/* Hero */}
      <Hero />

      {/* How It Works */}
      <HowItWorks />

      {/* Features */}
      <Features />

      {/* Pricing */}
      <Pricing />

      {/* Waitlist */}
      <Waitlist />

      {/* Footer */}
      <Footer />
    </div>
  );
}

/* ─── Navigation ─────────────────────────────────── */

function Nav() {
  const { user, loading } = useAuth();

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white">
            D
          </div>
          <span className="text-lg font-bold tracking-tight text-gray-900 dark:text-white">
            Docket
          </span>
        </Link>
        <div className="hidden items-center gap-8 sm:flex">
          <a
            href="#how-it-works"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            How it works
          </a>
          <a
            href="#features"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            Features
          </a>
          <a
            href="#pricing"
            className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            Pricing
          </a>
          {loading ? (
            <div className="h-8 w-20 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" />
          ) : user ? (
            <>
              <Link
                to="/dashboard"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Dashboard
              </Link>
              <Link
                to="/meetings/new"
                className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md"
              >
                New Meeting
              </Link>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
              >
                Sign in
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md"
              >
                Get started
              </Link>
            </>
          )}
        </div>
        {/* Mobile menu */}
        {!loading && (
          user ? (
            <Link
              to="/dashboard"
              className="rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 sm:hidden"
            >
              Dashboard
            </Link>
          ) : (
            <Link
              to="/signup"
              className="rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 sm:hidden"
            >
              Get started
            </Link>
          )
        )}
      </div>
    </header>
  );
}

/* ─── Hero ────────────────────────────────────────── */

function Hero() {
  return (
    <section className="relative isolate overflow-hidden pt-28 sm:pt-36">
      {/* Background pattern */}
      <div className="absolute inset-0 -z-10 bg-grid-pattern opacity-40 dark:opacity-20" />
      <div className="absolute -top-40 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-600/10" />
      <div className="absolute -bottom-40 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-purple-400/10 blur-3xl dark:bg-purple-600/10" />

      <div className="mx-auto max-w-7xl px-6 pb-20 text-center sm:pb-28">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
          <span className="flex h-2 w-2 animate-pulse rounded-full bg-indigo-500" />
          AI-powered meeting minutes
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-6xl sm:leading-[1.05] lg:text-7xl dark:text-white">
          Meetings shouldn't need a{" "}
          <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            note-taker
          </span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl dark:text-gray-400">
          Docket is an AI agent that joins your calendar meetings, captures
          decisions in real time, and sends polished minutes with clear action
          items — so your team stays aligned without lifting a finger.
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#waitlist"
            className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-indigo-500 hover:shadow-xl active:scale-[0.98]"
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
          <a
            href="#how-it-works"
            className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 active:scale-[0.98] dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
          >
            See how it works
          </a>
        </div>

        {/* Trusted by / social proof */}
        <p className="mt-16 text-sm font-medium text-gray-500 dark:text-gray-500">
          Used by consulting teams at
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {["Stratos Consulting", "Pioneer Agency", "Meridian Group", "Craft Ventures"].map(
            (name) => (
              <span
                key={name}
                className="text-sm font-semibold tracking-tight text-gray-400 dark:text-gray-600"
              >
                {name}
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}

/* ─── How It Works ────────────────────────────────── */

const steps = [
  {
    number: "01",
    title: "Connect your calendar",
    description:
      "Link your Google or Microsoft calendar with one click. Docket reads your meeting schedule and knows exactly which calls to join.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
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
        <path
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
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
        <path
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
    ),
  },
];

function HowItWorks() {
  return (
    <section id="how-it-works" className="border-t border-gray-100 py-24 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            How it works
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Three steps to meeting clarity
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Set it up once. Docket handles the rest — from calendar to inbox.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((step, i) => (
            <div
              key={step.number}
              className="group relative rounded-2xl border border-gray-100 bg-white p-8 transition-all hover:border-indigo-100 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-900"
            >
              <span className="text-5xl font-black text-indigo-100 dark:text-indigo-950">
                {step.number}
              </span>
              <div className="mt-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                {step.icon}
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Features ────────────────────────────────────── */

const features = [
  {
    title: "Auto-joins Zoom, Meet & Teams",
    description:
      "Docket connects to your calendar and joins meetings on any major platform. No invite links, no manual entry — just seamless attendance.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
        <path
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
    ),
  },
  {
    title: "Real-time note capture",
    description:
      "Docket listens and transcribes throughout the meeting, capturing decisions, key discussion points, and important context as they happen.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M19.114 5.636a2 2 0 010 2.828l-9.9 9.9-4.243 1.414 1.414-4.242 9.9-9.9a2 2 0 012.828 0z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
        <path
          d="M16.5 6.5l2-2"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
    ),
  },
  {
    title: "AI-generated minutes",
    description:
      "Raw notes become polished, structured minutes with executive summaries, discussion highlights, and clear next steps — no editing required.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
    ),
  },
  {
    title: "Action item tracking",
    description:
      "Every decision and task becomes a tracked action item with an owner and deadline. Follow up without chasing down what was agreed.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
    ),
  },
  {
    title: "Instant distribution",
    description:
      "Minutes are automatically emailed to all attendees within minutes of the meeting ending. No one misses a follow-up because they weren't CC'd.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
    ),
  },
  {
    title: "CRM & webhook integrations",
    description:
      "Connect Docket to your CRM, Slack, Notion, or any webhook endpoint. Minutes and action items flow into your existing workflows automatically.",
    icon: (
      <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={1.5}
        />
      </svg>
    ),
  },
];

function Features() {
  return (
    <section
      id="features"
      className="border-t border-gray-100 bg-gray-50/50 py-24 dark:border-gray-800 dark:bg-gray-900/50"
    >
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            Features
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Everything you need to reclaim your meetings
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Docket handles the full meeting lifecycle — from joining to
            distributing — so your team can focus on the conversation.
          </p>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group rounded-xl border border-gray-100 bg-white p-6 transition-all hover:border-indigo-100 hover:shadow-md dark:border-gray-800 dark:bg-gray-950 dark:hover:border-indigo-900"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400">
                {feature.icon}
              </div>
              <h3 className="mt-4 text-lg font-bold text-gray-900 dark:text-white">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Pricing ─────────────────────────────────────── */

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
    <section id="pricing" className="border-t border-gray-100 py-24 dark:border-gray-800">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            Pricing
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400">
            Start small and scale as your team grows. No hidden fees, no
            surprises.
          </p>
        </div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative flex flex-col rounded-2xl border p-8 transition-all hover:shadow-lg ${
                plan.featured
                  ? "border-indigo-200 bg-indigo-50 shadow-md dark:border-indigo-800 dark:bg-indigo-950/30"
                  : "border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900"
              }`}
            >
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white">
                  Most popular
                </span>
              )}
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                {plan.name}
              </h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {plan.period}
                  </span>
                )}
              </div>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                {plan.description}
              </p>
              <ul className="mt-8 flex-1 space-y-3">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300"
                  >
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
                className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${
                  plan.featured
                    ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 hover:shadow-md"
                    : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"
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

/* ─── Waitlist Signup ─────────────────────────────── */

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
    <section
      id="waitlist"
      className="border-t border-gray-100 bg-indigo-600 py-24 dark:border-gray-800"
    >
      <div className="mx-auto max-w-2xl px-6 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Get early access to Docket
        </h2>
        <p className="mt-4 text-lg text-indigo-100">
          Be the first to try Docket. Join the waitlist and we'll notify you
          when we launch.
        </p>

        {submitted ? (
          <div className="mt-10 rounded-2xl border border-indigo-400/30 bg-indigo-500/30 p-8 backdrop-blur-sm">
            <svg
              className="mx-auto h-12 w-12 text-indigo-200"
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
            <p className="mt-4 text-xl font-semibold text-white">
              You're on the list!
            </p>
            <p className="mt-2 text-indigo-100">
              We'll keep you posted on launch updates. Thanks for your interest
              in Docket.
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <input
              type="email"
              required
              placeholder="you@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
              className="flex-1 rounded-full border border-indigo-400/30 bg-white/10 px-5 py-3.5 text-white placeholder-indigo-200 backdrop-blur-sm transition-all focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 shadow-sm transition-all hover:bg-indigo-50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Submitting..." : "Join the waitlist"}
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
              <p className="mt-3 text-sm text-indigo-200">{error}</p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}

/* ─── Footer ──────────────────────────────────────── */

function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-white py-12 dark:border-gray-800 dark:bg-gray-950">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-xs font-bold text-white">
              D
            </div>
            <span className="font-semibold text-gray-900 dark:text-white">
              Docket
            </span>
            <span className="text-sm text-gray-400 dark:text-gray-600">
              — AI meeting minutes
            </span>
          </div>
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
            >
              Privacy
            </a>
            <a
              href="#"
              className="text-sm text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
            >
              Terms
            </a>
            <a
              href="https://cto.new"
              className="text-sm text-gray-400 underline underline-offset-2 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300"
            >
              Built with cto.new
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}