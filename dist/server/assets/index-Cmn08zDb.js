import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useRouter, isRedirect, Link } from "@tanstack/react-router";
import * as React from "react";
import { useState } from "react";
import { c as createSsrRpc, u as useAuth } from "./router-DJcKDxp-.js";
import { c as createServerFn } from "../server.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
function useServerFn(serverFn) {
  const router = useRouter();
  return React.useCallback(async (...args) => {
    try {
      const res = await serverFn(...args);
      if (isRedirect(res)) throw res;
      return res;
    } catch (err) {
      if (isRedirect(err)) {
        err.options._fromLocation = router.stores.location.get();
        return router.navigate(router.resolveRedirect(err).options);
      }
      throw err;
    }
  }, [router, serverFn]);
}
const submitWaitlist = createServerFn({
  method: "POST"
}).validator((d) => d).handler(createSsrRpc("4f4d334f790652fbb831a06f304e1ac455bb800265a36c241c8f0bd2da1eabdd"));
function Home() {
  return /* @__PURE__ */ jsxs("div", { className: "min-h-dvh", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(HowItWorks, {}),
    /* @__PURE__ */ jsx(Features, {}),
    /* @__PURE__ */ jsx(Pricing, {}),
    /* @__PURE__ */ jsx(Waitlist, {}),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function Nav() {
  const {
    user,
    loading
  } = useAuth();
  return /* @__PURE__ */ jsx("header", { className: "fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white", children: "D" }),
      /* @__PURE__ */ jsx("span", { className: "text-lg font-bold tracking-tight text-gray-900 dark:text-white", children: "Docket" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hidden items-center gap-8 sm:flex", children: [
      /* @__PURE__ */ jsx("a", { href: "#how-it-works", className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "How it works" }),
      /* @__PURE__ */ jsx("a", { href: "#features", className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Features" }),
      /* @__PURE__ */ jsx("a", { href: "#pricing", className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Pricing" }),
      loading ? /* @__PURE__ */ jsx("div", { className: "h-8 w-20 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" }) : user ? /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Dashboard" }),
        /* @__PURE__ */ jsx(Link, { to: "/meetings/new", className: "rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md", children: "New Meeting" })
      ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
        /* @__PURE__ */ jsx(Link, { to: "/login", className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Sign in" }),
        /* @__PURE__ */ jsx(Link, { to: "/signup", className: "rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md", children: "Get started" })
      ] })
    ] }),
    !loading && (user ? /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 sm:hidden", children: "Dashboard" }) : /* @__PURE__ */ jsx(Link, { to: "/signup", className: "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-500 sm:hidden", children: "Get started" }))
  ] }) });
}
function Hero() {
  return /* @__PURE__ */ jsxs("section", { className: "relative isolate overflow-hidden pt-28 sm:pt-36", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-grid-pattern opacity-40 dark:opacity-20" }),
    /* @__PURE__ */ jsx("div", { className: "absolute -top-40 right-0 -z-10 h-[500px] w-[500px] rounded-full bg-indigo-400/10 blur-3xl dark:bg-indigo-600/10" }),
    /* @__PURE__ */ jsx("div", { className: "absolute -bottom-40 left-0 -z-10 h-[500px] w-[500px] rounded-full bg-purple-400/10 blur-3xl dark:bg-purple-600/10" }),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6 pb-20 text-center sm:pb-28", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-2 w-2 animate-pulse rounded-full bg-indigo-500" }),
        "AI-powered meeting minutes"
      ] }),
      /* @__PURE__ */ jsxs("h1", { className: "mx-auto max-w-4xl text-4xl font-extrabold leading-[1.1] tracking-tight text-gray-900 sm:text-6xl sm:leading-[1.05] lg:text-7xl dark:text-white", children: [
        "Meetings shouldn't need a",
        " ",
        /* @__PURE__ */ jsx("span", { className: "bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent", children: "note-taker" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl dark:text-gray-400", children: "Docket is an AI agent that joins your calendar meetings, captures decisions in real time, and sends polished minutes with clear action items — so your team stays aligned without lifting a finger." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row", children: [
        /* @__PURE__ */ jsxs("a", { href: "#waitlist", className: "inline-flex items-center gap-2 rounded-full bg-indigo-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-indigo-500 hover:shadow-xl active:scale-[0.98]", children: [
          "Get early access",
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 12h14M12 5l7 7-7 7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) })
        ] }),
        /* @__PURE__ */ jsx("a", { href: "#how-it-works", className: "inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 transition-all hover:bg-gray-50 active:scale-[0.98] dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800", children: "See how it works" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-16 text-sm font-medium text-gray-500 dark:text-gray-500", children: "Used by consulting teams at" }),
      /* @__PURE__ */ jsx("div", { className: "mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-4", children: ["Stratos Consulting", "Pioneer Agency", "Meridian Group", "Craft Ventures"].map((name) => /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold tracking-tight text-gray-400 dark:text-gray-600", children: name }, name)) })
    ] })
  ] });
}
const steps = [{
  number: "01",
  title: "Connect your calendar",
  description: "Link your Google or Microsoft calendar with one click. Docket reads your meeting schedule and knows exactly which calls to join.",
  icon: /* @__PURE__ */ jsx("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) })
}, {
  number: "02",
  title: "Docket joins your meetings",
  description: "At the scheduled time, Docket automatically joins via Zoom, Google Meet, or Teams. It listens, captures key points, and tracks decisions.",
  icon: /* @__PURE__ */ jsx("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) })
}, {
  number: "03",
  title: "Get polished minutes instantly",
  description: "Minutes after the meeting ends, attendees receive clean, organized notes with action items and owners — ready to forward to stakeholders.",
  icon: /* @__PURE__ */ jsx("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) })
}];
function HowItWorks() {
  return /* @__PURE__ */ jsx("section", { id: "how-it-works", className: "border-t border-gray-100 py-24 dark:border-gray-800", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
      /* @__PURE__ */ jsx("span", { className: "inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300", children: "How it works" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white", children: "Three steps to meeting clarity" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-lg text-gray-600 dark:text-gray-400", children: "Set it up once. Docket handles the rest — from calendar to inbox." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-16 grid gap-8 md:grid-cols-3", children: steps.map((step, i) => /* @__PURE__ */ jsxs("div", { className: "group relative rounded-2xl border border-gray-100 bg-white p-8 transition-all hover:border-indigo-100 hover:shadow-lg dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-900", children: [
      /* @__PURE__ */ jsx("span", { className: "text-5xl font-black text-indigo-100 dark:text-indigo-950", children: step.number }),
      /* @__PURE__ */ jsx("div", { className: "mt-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400", children: step.icon }),
      /* @__PURE__ */ jsx("h3", { className: "mt-4 text-xl font-bold text-gray-900 dark:text-white", children: step.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-gray-600 dark:text-gray-400", children: step.description })
    ] }, step.number)) })
  ] }) });
}
const features = [{
  title: "Auto-joins Zoom, Meet & Teams",
  description: "Docket connects to your calendar and joins meetings on any major platform. No invite links, no manual entry — just seamless attendance.",
  icon: /* @__PURE__ */ jsxs("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: [
    /* @__PURE__ */ jsx("path", { d: "M15 10.5a3 3 0 11-6 0 3 3 0 016 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }),
    /* @__PURE__ */ jsx("path", { d: "M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 })
  ] })
}, {
  title: "Real-time note capture",
  description: "Docket listens and transcribes throughout the meeting, capturing decisions, key discussion points, and important context as they happen.",
  icon: /* @__PURE__ */ jsxs("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: [
    /* @__PURE__ */ jsx("path", { d: "M19.114 5.636a2 2 0 010 2.828l-9.9 9.9-4.243 1.414 1.414-4.242 9.9-9.9a2 2 0 012.828 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }),
    /* @__PURE__ */ jsx("path", { d: "M16.5 6.5l2-2", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 })
  ] })
}, {
  title: "AI-generated minutes",
  description: "Raw notes become polished, structured minutes with executive summaries, discussion highlights, and clear next steps — no editing required.",
  icon: /* @__PURE__ */ jsx("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) })
}, {
  title: "Action item tracking",
  description: "Every decision and task becomes a tracked action item with an owner and deadline. Follow up without chasing down what was agreed.",
  icon: /* @__PURE__ */ jsx("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) })
}, {
  title: "Instant distribution",
  description: "Minutes are automatically emailed to all attendees within minutes of the meeting ending. No one misses a follow-up because they weren't CC'd.",
  icon: /* @__PURE__ */ jsx("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) })
}, {
  title: "CRM & webhook integrations",
  description: "Connect Docket to your CRM, Slack, Notion, or any webhook endpoint. Minutes and action items flow into your existing workflows automatically.",
  icon: /* @__PURE__ */ jsx("svg", { className: "h-6 w-6", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) })
}];
function Features() {
  return /* @__PURE__ */ jsx("section", { id: "features", className: "border-t border-gray-100 bg-gray-50/50 py-24 dark:border-gray-800 dark:bg-gray-900/50", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
      /* @__PURE__ */ jsx("span", { className: "inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300", children: "Features" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white", children: "Everything you need to reclaim your meetings" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-lg text-gray-600 dark:text-gray-400", children: "Docket handles the full meeting lifecycle — from joining to distributing — so your team can focus on the conversation." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3", children: features.map((feature) => /* @__PURE__ */ jsxs("div", { className: "group rounded-xl border border-gray-100 bg-white p-6 transition-all hover:border-indigo-100 hover:shadow-md dark:border-gray-800 dark:bg-gray-950 dark:hover:border-indigo-900", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400", children: feature.icon }),
      /* @__PURE__ */ jsx("h3", { className: "mt-4 text-lg font-bold text-gray-900 dark:text-white", children: feature.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm leading-relaxed text-gray-600 dark:text-gray-400", children: feature.description })
    ] }, feature.title)) })
  ] }) });
}
const plans = [{
  name: "Starter",
  price: "$29",
  period: "/user/month",
  description: "Perfect for small teams getting started with AI meeting notes.",
  features: ["Up to 5 users", "Auto-join Zoom, Meet & Teams", "AI-generated meeting minutes", "Action item extraction", "Email distribution", "Standard support"],
  cta: "Get started",
  featured: false
}, {
  name: "Team",
  price: "$199",
  period: "/month",
  description: "For growing teams that need integrations and advanced features.",
  features: ["Up to 10 users", "Everything in Starter", "CRM integrations", "Webhook integrations", "Custom branding", "Priority support"],
  cta: "Start free trial",
  featured: true
}, {
  name: "Business",
  price: "Custom",
  period: "",
  description: "For organizations with enterprise-grade requirements.",
  features: ["Unlimited users", "Everything in Team", "SSO / SAML", "Dedicated AI fine-tuning", "Custom data retention", "Dedicated account manager"],
  cta: "Contact sales",
  featured: false
}];
function Pricing() {
  return /* @__PURE__ */ jsx("section", { id: "pricing", className: "border-t border-gray-100 py-24 dark:border-gray-800", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
      /* @__PURE__ */ jsx("span", { className: "inline-block rounded-full bg-indigo-100 px-4 py-1.5 text-sm font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300", children: "Pricing" }),
      /* @__PURE__ */ jsx("h2", { className: "mt-4 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl dark:text-white", children: "Simple, transparent pricing" }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-lg text-gray-600 dark:text-gray-400", children: "Start small and scale as your team grows. No hidden fees, no surprises." })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "mt-16 grid gap-8 lg:grid-cols-3", children: plans.map((plan) => /* @__PURE__ */ jsxs("div", { className: `relative flex flex-col rounded-2xl border p-8 transition-all hover:shadow-lg ${plan.featured ? "border-indigo-200 bg-indigo-50 shadow-md dark:border-indigo-800 dark:bg-indigo-950/30" : "border-gray-100 bg-white dark:border-gray-800 dark:bg-gray-900"}`, children: [
      plan.featured && /* @__PURE__ */ jsx("span", { className: "absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 px-4 py-1 text-xs font-semibold text-white", children: "Most popular" }),
      /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold text-gray-900 dark:text-white", children: plan.name }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 flex items-baseline gap-1", children: [
        /* @__PURE__ */ jsx("span", { className: "text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white", children: plan.price }),
        plan.period && /* @__PURE__ */ jsx("span", { className: "text-sm text-gray-500 dark:text-gray-400", children: plan.period })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-gray-600 dark:text-gray-400", children: plan.description }),
      /* @__PURE__ */ jsx("ul", { className: "mt-8 flex-1 space-y-3", children: plan.features.map((f) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300", children: [
        /* @__PURE__ */ jsx("svg", { className: "h-4 w-4 flex-shrink-0 text-indigo-500", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 13l4 4L19 7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) }),
        f
      ] }, f)) }),
      /* @__PURE__ */ jsx("a", { href: "#waitlist", className: `mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98] ${plan.featured ? "bg-indigo-600 text-white shadow-sm hover:bg-indigo-500 hover:shadow-md" : "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`, children: plan.cta })
    ] }, plan.name)) })
  ] }) });
}
function Waitlist() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submitWaitlistFn = useServerFn(submitWaitlist);
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setLoading(true);
    setError("");
    try {
      const result = await submitWaitlistFn({
        email: email.trim()
      });
      if (result.error) {
        throw new Error(result.error);
      }
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsx("section", { id: "waitlist", className: "border-t border-gray-100 bg-indigo-600 py-24 dark:border-gray-800", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl px-6 text-center", children: [
    /* @__PURE__ */ jsx("h2", { className: "text-3xl font-bold tracking-tight text-white sm:text-4xl", children: "Get early access to Docket" }),
    /* @__PURE__ */ jsx("p", { className: "mt-4 text-lg text-indigo-100", children: "Be the first to try Docket. Join the waitlist and we'll notify you when we launch." }),
    submitted ? /* @__PURE__ */ jsxs("div", { className: "mt-10 rounded-2xl border border-indigo-400/30 bg-indigo-500/30 p-8 backdrop-blur-sm", children: [
      /* @__PURE__ */ jsx("svg", { className: "mx-auto h-12 w-12 text-indigo-200", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
      /* @__PURE__ */ jsx("p", { className: "mt-4 text-xl font-semibold text-white", children: "You're on the list!" }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-indigo-100", children: "We'll keep you posted on launch updates. Thanks for your interest in Docket." })
    ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row", children: [
      /* @__PURE__ */ jsx("input", { type: "email", required: true, placeholder: "you@company.com", value: email, onChange: (e) => setEmail(e.target.value), disabled: loading, className: "flex-1 rounded-full border border-indigo-400/30 bg-white/10 px-5 py-3.5 text-white placeholder-indigo-200 backdrop-blur-sm transition-all focus:border-white/50 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-50" }),
      /* @__PURE__ */ jsxs("button", { type: "submit", disabled: loading, className: "inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-indigo-700 shadow-sm transition-all hover:bg-indigo-50 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed", children: [
        loading ? "Submitting..." : "Join the waitlist",
        /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 12h14M12 5l7 7-7 7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) })
      ] }),
      error && /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-indigo-200", children: error })
    ] })
  ] }) });
}
function Footer() {
  return /* @__PURE__ */ jsx("footer", { className: "border-t border-gray-100 bg-white py-12 dark:border-gray-800 dark:bg-gray-950", children: /* @__PURE__ */ jsx("div", { className: "mx-auto max-w-7xl px-6", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center justify-between gap-4 sm:flex-row", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-xs font-bold text-white", children: "D" }),
      /* @__PURE__ */ jsx("span", { className: "font-semibold text-gray-900 dark:text-white", children: "Docket" }),
      /* @__PURE__ */ jsx("span", { className: "text-sm text-gray-400 dark:text-gray-600", children: "— AI meeting minutes" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ jsx("a", { href: "#", className: "text-sm text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300", children: "Privacy" }),
      /* @__PURE__ */ jsx("a", { href: "#", className: "text-sm text-gray-400 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300", children: "Terms" }),
      /* @__PURE__ */ jsx("a", { href: "https://cto.new", className: "text-sm text-gray-400 underline underline-offset-2 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300", children: "Built with cto.new" })
    ] })
  ] }) }) });
}
export {
  Home as component
};
