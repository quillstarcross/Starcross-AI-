import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useRouter, isRedirect, Link } from "@tanstack/react-router";
import * as React from "react";
import { useState, useEffect } from "react";
import { c as createSsrRpc, u as useAuth } from "./router-C5w-RNeV.js";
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
  return /* @__PURE__ */ jsxs("div", { className: "min-h-dvh overflow-x-hidden", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsx(Hero, {}),
    /* @__PURE__ */ jsx(SocialProof, {}),
    /* @__PURE__ */ jsx(HowItWorks, {}),
    /* @__PURE__ */ jsx(Features, {}),
    /* @__PURE__ */ jsx(Testimonial, {}),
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
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return /* @__PURE__ */ jsx("header", { className: `fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "glass border-b border-white/20 shadow-sm" : "bg-transparent border-b border-transparent"} dark:border-white/5`, children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2.5 group", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all group-hover:scale-105 group-hover:shadow-indigo-500/40", children: "D" }),
      /* @__PURE__ */ jsx("span", { className: "text-lg font-bold tracking-tight text-gray-900 dark:text-white", children: "Docket" })
    ] }),
    /* @__PURE__ */ jsxs("nav", { className: "hidden items-center gap-1 sm:flex", children: [
      /* @__PURE__ */ jsx("a", { href: "#how-it-works", className: "rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5", children: "How it works" }),
      /* @__PURE__ */ jsx("a", { href: "#features", className: "rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5", children: "Features" }),
      /* @__PURE__ */ jsx("a", { href: "#pricing", className: "rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 hover:bg-gray-100/50 dark:text-gray-400 dark:hover:text-white dark:hover:bg-white/5", children: "Pricing" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex items-center gap-3", children: loading ? /* @__PURE__ */ jsx("div", { className: "h-9 w-24 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" }) : user ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "hidden sm:inline-flex rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Dashboard" }),
      /* @__PURE__ */ jsx(Link, { to: "/meetings/new", className: "rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-105 active:scale-95", children: "New Meeting" })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(Link, { to: "/login", className: "hidden sm:inline-flex rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Sign in" }),
      /* @__PURE__ */ jsx(Link, { to: "/signup", className: "rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-105 active:scale-95", children: "Get started" })
    ] }) })
  ] }) });
}
function Hero() {
  return /* @__PURE__ */ jsxs("section", { className: "relative isolate min-h-dvh flex items-center overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-br from-indigo-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-950 dark:to-indigo-950", style: {
      backgroundSize: "400% 400%",
      animation: "gradient-shift 15s ease-in-out infinite alternate"
    } }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-grid-pattern animate-grid-pulse" }),
    /* @__PURE__ */ jsx("div", { className: "hero-glow -top-20 -right-20 h-[600px] w-[600px] bg-indigo-400/25 dark:bg-indigo-600/20", style: {
      animationDelay: "0s"
    } }),
    /* @__PURE__ */ jsx("div", { className: "hero-glow -bottom-40 -left-40 h-[500px] w-[500px] bg-purple-400/25 dark:bg-purple-600/20", style: {
      animationDelay: "3s"
    } }),
    /* @__PURE__ */ jsx("div", { className: "hero-glow top-1/2 left-1/3 h-[400px] w-[400px] bg-fuchsia-300/20 dark:bg-fuchsia-600/15", style: {
      animationDelay: "5s"
    } }),
    /* @__PURE__ */ jsx("div", { className: "mx-auto w-full max-w-7xl px-6 pt-28 pb-20 sm:pt-36 sm:pb-28", children: /* @__PURE__ */ jsxs("div", { className: "flex flex-col items-center gap-16 lg:flex-row lg:items-center lg:gap-12", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-1 text-center lg:text-left", children: [
        /* @__PURE__ */ jsxs("div", { className: "mx-auto lg:mx-0 mb-8 inline-flex items-center gap-2 rounded-full border border-indigo-200/60 bg-indigo-50/80 px-4 py-2 text-sm font-medium text-indigo-700 backdrop-blur-sm dark:border-indigo-800/50 dark:bg-indigo-950/60 dark:text-indigo-300 animate-fade-in-down", children: [
          /* @__PURE__ */ jsxs("span", { className: "relative flex h-2.5 w-2.5", children: [
            /* @__PURE__ */ jsx("span", { className: "absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" }),
            /* @__PURE__ */ jsx("span", { className: "relative inline-flex h-2.5 w-2.5 rounded-full bg-indigo-500" })
          ] }),
          "AI-powered meeting minutes — now in beta"
        ] }),
        /* @__PURE__ */ jsxs("h1", { className: "text-5xl font-extrabold leading-[1.08] tracking-tight text-gray-900 sm:text-7xl lg:text-7xl xl:text-8xl dark:text-white", children: [
          /* @__PURE__ */ jsx("span", { className: "animate-fade-in", style: {
            animationDelay: "0.1s"
          }, children: "Meetings" }),
          /* @__PURE__ */ jsx("br", {}),
          /* @__PURE__ */ jsxs("span", { className: "animate-fade-in", style: {
            animationDelay: "0.2s"
          }, children: [
            "shouldn't need a",
            " "
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-gradient animate-fade-in", style: {
            animationDelay: "0.3s"
          }, children: "note-taker" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-8 max-w-xl mx-auto lg:mx-0 text-lg leading-relaxed text-gray-500 sm:text-xl dark:text-gray-400 animate-fade-in-up", style: {
          animationDelay: "0.4s"
        }, children: "Docket is an AI agent that joins your Zoom, Meet, or Teams calls, captures decisions in real time, and sends polished minutes with clear action items — so your team stays aligned without lifting a finger." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-10 flex flex-col items-center gap-4 sm:flex-row lg:justify-start animate-fade-in-up", style: {
          animationDelay: "0.5s"
        }, children: [
          /* @__PURE__ */ jsxs("a", { href: "#waitlist", className: "group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-xl shadow-indigo-500/25 transition-all hover:shadow-indigo-500/40 hover:scale-105 active:scale-95", children: [
            "Get early access",
            /* @__PURE__ */ jsx("svg", { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 12h14M12 5l7 7-7 7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) })
          ] }),
          /* @__PURE__ */ jsxs("a", { href: "#how-it-works", className: "inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/80 px-8 py-4 text-base font-semibold text-gray-700 backdrop-blur-sm transition-all hover:bg-white hover:border-gray-300 hover:shadow-lg active:scale-95 dark:border-gray-700 dark:bg-gray-900/80 dark:text-gray-300 dark:hover:bg-gray-900", children: [
            /* @__PURE__ */ jsxs("svg", { className: "h-5 w-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ jsx("path", { d: "M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z", fill: "currentColor", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }),
              /* @__PURE__ */ jsx("path", { d: "M21 12a9 9 0 11-18 0 9 9 0 0118 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 })
            ] }),
            "See how it works"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "flex-1 animate-slide-in-right hidden lg:block", style: {
        animationDelay: "0.3s"
      }, children: /* @__PURE__ */ jsx(MockMinutesCard, {}) })
    ] }) })
  ] });
}
function MockMinutesCard() {
  return /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-md", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute -inset-4 rounded-3xl bg-gradient-to-br from-indigo-400/20 via-purple-400/20 to-fuchsia-400/20 blur-2xl" }),
    /* @__PURE__ */ jsxs("div", { className: "relative glass-card rounded-2xl p-6 shadow-2xl", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 pb-4 border-b border-gray-100 dark:border-gray-700/50", children: [
        /* @__PURE__ */ jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 text-xs font-bold text-white shadow-md", children: "D" }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("div", { className: "text-sm font-bold text-gray-900 dark:text-white", children: "Docket Minutes" }),
          /* @__PURE__ */ jsx("div", { className: "text-xs text-gray-400", children: "Just now" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-1 rounded-full bg-green-50 px-2.5 py-0.5 text-xs font-medium text-green-700 dark:bg-green-950 dark:text-green-400", children: [
            /* @__PURE__ */ jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-green-500" }),
            "Completed"
          ] }),
          /* @__PURE__ */ jsx("span", { className: "text-xs text-gray-400", children: "Client Strategy Call" })
        ] }),
        /* @__PURE__ */ jsx("h3", { className: "mt-3 text-lg font-bold text-gray-900 dark:text-white", children: "Q4 Planning Review" }),
        /* @__PURE__ */ jsxs("div", { className: "mt-2 flex items-center gap-2 text-xs text-gray-400", children: [
          /* @__PURE__ */ jsx("svg", { className: "h-3.5 w-3.5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) }),
          "45 min · 4 attendees"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-4 space-y-2.5", children: [
        /* @__PURE__ */ jsx("div", { className: "h-2 rounded-full bg-gray-200/70 dark:bg-gray-700/50 w-full" }),
        /* @__PURE__ */ jsx("div", { className: "h-2 rounded-full bg-gray-200/70 dark:bg-gray-700/50 w-5/6" }),
        /* @__PURE__ */ jsx("div", { className: "h-2 rounded-full bg-gray-200/70 dark:bg-gray-700/50 w-4/6" }),
        /* @__PURE__ */ jsx("div", { className: "h-2 rounded-full bg-gray-100/50 dark:bg-gray-800/50 w-3/6" })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-5 space-y-2", children: [
        /* @__PURE__ */ jsx("div", { className: "text-xs font-semibold uppercase tracking-wider text-gray-400", children: "Action Items" }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2.5", children: [
          /* @__PURE__ */ jsx("div", { className: "mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-400", children: /* @__PURE__ */ jsx("svg", { className: "h-3 w-3", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 13l4 4L19 7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5 }) }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "text-sm font-medium text-gray-800 dark:text-gray-200", children: "Draft Q4 budget proposal" }),
            /* @__PURE__ */ jsx("div", { className: "text-xs text-gray-400", children: "Sarah Chen · Oct 25" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-2.5", children: [
          /* @__PURE__ */ jsx("div", { className: "mt-0.5 flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 text-amber-600 dark:bg-amber-950 dark:text-amber-400", children: /* @__PURE__ */ jsx("svg", { className: "h-3 w-3", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2.5 }) }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("div", { className: "text-sm font-medium text-gray-800 dark:text-gray-200", children: "Schedule follow-up with engineering" }),
            /* @__PURE__ */ jsx("div", { className: "text-xs text-gray-400", children: "Marcus Lee · Oct 22" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-5 flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700/50", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex -space-x-1.5", children: [
          /* @__PURE__ */ jsx("div", { className: "h-6 w-6 rounded-full bg-indigo-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-indigo-600", children: "S" }),
          /* @__PURE__ */ jsx("div", { className: "h-6 w-6 rounded-full bg-purple-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-purple-600", children: "M" }),
          /* @__PURE__ */ jsx("div", { className: "h-6 w-6 rounded-full bg-fuchsia-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-fuchsia-600", children: "J" }),
          /* @__PURE__ */ jsx("div", { className: "h-6 w-6 rounded-full bg-gray-200 ring-2 ring-white dark:ring-gray-800 flex items-center justify-center text-[10px] font-bold text-gray-500", children: "+1" })
        ] }),
        /* @__PURE__ */ jsx("span", { className: "text-xs text-gray-400", children: "Sent to all attendees" })
      ] })
    ] })
  ] });
}
function SocialProof() {
  const logos = [{
    name: "Stratos",
    letter: "S",
    color: "from-indigo-500 to-blue-600"
  }, {
    name: "Pioneer",
    letter: "P",
    color: "from-purple-500 to-fuchsia-600"
  }, {
    name: "Meridian",
    letter: "M",
    color: "from-violet-500 to-purple-600"
  }, {
    name: "Atlas",
    letter: "A",
    color: "from-blue-500 to-cyan-600"
  }, {
    name: "Craft",
    letter: "C",
    color: "from-fuchsia-500 to-pink-600"
  }];
  return /* @__PURE__ */ jsx("section", { className: "border-y border-gray-100 bg-white/50 py-12 dark:border-gray-800 dark:bg-gray-950/50", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
    /* @__PURE__ */ jsx("p", { className: "text-center text-xs font-semibold uppercase tracking-[0.2em] text-gray-400 dark:text-gray-500", children: "Trusted by consulting teams at" }),
    /* @__PURE__ */ jsx("div", { className: "mt-8 flex flex-wrap items-center justify-center gap-x-12 gap-y-6", children: logos.map((logo) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 group", children: [
      /* @__PURE__ */ jsx("div", { className: `flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br ${logo.color} text-sm font-bold text-white shadow-md transition-all group-hover:scale-110 group-hover:shadow-lg`, children: logo.letter }),
      /* @__PURE__ */ jsx("span", { className: "text-sm font-semibold text-gray-400 transition-colors group-hover:text-gray-600 dark:text-gray-500 dark:group-hover:text-gray-300", children: logo.name })
    ] }, logo.name)) })
  ] }) });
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
  return /* @__PURE__ */ jsxs("section", { id: "how-it-works", className: "relative py-24 sm:py-32 overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-white dark:bg-gray-950" }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 text-sm font-semibold text-indigo-700 backdrop-blur-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300", children: [
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M13 10V3L4 14h7v7l9-11h-7z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
          "How it works"
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white", children: [
          "Three steps to",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "meeting clarity" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400", children: "Set it up once. Docket handles the rest — from calendar to inbox." })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "mt-20", children: [
        /* @__PURE__ */ jsxs("div", { className: "relative hidden lg:block", children: [
          /* @__PURE__ */ jsx("div", { className: "timeline-line absolute left-1/2 top-0 h-full -translate-x-1/2" }),
          steps.map((step, i) => /* @__PURE__ */ jsx(StepRow, { step, index: i }, step.number))
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex flex-col gap-8 lg:hidden", children: steps.map((step, i) => /* @__PURE__ */ jsx(MobileStep, { step, index: i }, step.number)) })
      ] })
    ] })
  ] });
}
function StepRow({
  step,
  index
}) {
  const isRight = index % 2 === 1;
  return /* @__PURE__ */ jsxs("div", { className: `relative flex items-center ${isRight ? "flex-row-reverse" : ""} mb-16 last:mb-0`, children: [
    /* @__PURE__ */ jsx("div", { className: `w-[42%] ${isRight ? "text-right pr-16" : "pl-16"}`, children: /* @__PURE__ */ jsxs("div", { className: "glass-card rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:scale-[1.02]", children: [
      /* @__PURE__ */ jsxs("div", { className: `flex items-center gap-4 ${isRight ? "flex-row-reverse" : ""}`, children: [
        /* @__PURE__ */ jsx("span", { className: "text-6xl font-black text-indigo-100/80 dark:text-indigo-950 select-none", children: step.number }),
        /* @__PURE__ */ jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25", children: step.icon })
      ] }),
      /* @__PURE__ */ jsx("h3", { className: `mt-5 text-xl font-bold text-gray-900 dark:text-white ${isRight ? "text-right" : ""}`, children: step.title }),
      /* @__PURE__ */ jsx("p", { className: `mt-2 text-gray-500 dark:text-gray-400 leading-relaxed ${isRight ? "text-right" : ""}`, children: step.description })
    ] }) }),
    /* @__PURE__ */ jsx("div", { className: "timeline-dot absolute left-1/2 -translate-x-1/2" }),
    /* @__PURE__ */ jsx("div", { className: "w-[42%]" })
  ] });
}
function MobileStep({
  step,
  index
}) {
  return /* @__PURE__ */ jsx("div", { className: "glass-card rounded-2xl p-6 relative", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start gap-5", children: [
    /* @__PURE__ */ jsxs("div", { className: "relative flex flex-col items-center", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/25 z-10", children: step.icon }),
      index < steps.length - 1 && /* @__PURE__ */ jsx("div", { className: "w-0.5 h-10 bg-gradient-to-b from-indigo-400 to-transparent mt-2" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex-1 pt-1", children: [
      /* @__PURE__ */ jsxs("span", { className: "text-sm font-bold text-indigo-500 dark:text-indigo-400", children: [
        "Step ",
        step.number
      ] }),
      /* @__PURE__ */ jsx("h3", { className: "mt-1 text-xl font-bold text-gray-900 dark:text-white", children: step.title }),
      /* @__PURE__ */ jsx("p", { className: "mt-2 text-gray-500 dark:text-gray-400 leading-relaxed", children: step.description })
    ] })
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
  return /* @__PURE__ */ jsxs("section", { id: "features", className: "relative py-24 sm:py-32 overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-white via-indigo-50/20 to-white dark:from-gray-950 dark:via-indigo-950/10 dark:to-gray-950" }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 text-sm font-semibold text-indigo-700 backdrop-blur-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300", children: [
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
          "Features"
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white", children: [
          "Everything you need to",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "reclaim your meetings" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400", children: "Docket handles the full meeting lifecycle — from joining to distributing — so your team can focus on the conversation." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-3", children: features.map((feature) => /* @__PURE__ */ jsxs("div", { className: "group glass-card rounded-2xl p-8 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl", children: [
        /* @__PURE__ */ jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400 ring-1 ring-indigo-500/20 transition-all group-hover:from-indigo-500 group-hover:to-purple-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-indigo-500/25 group-hover:ring-0", children: feature.icon }),
        /* @__PURE__ */ jsx("h3", { className: "mt-6 text-lg font-bold text-gray-900 dark:text-white", children: feature.title }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400", children: feature.description })
      ] }, feature.title)) })
    ] })
  ] });
}
function Testimonial() {
  return /* @__PURE__ */ jsxs("section", { className: "relative py-24 sm:py-32 overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid-pattern opacity-10" }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-4xl px-6 text-center", children: [
      /* @__PURE__ */ jsx("div", { className: "inline-flex items-center gap-1 mb-8", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsx("svg", { className: "h-5 w-5 text-yellow-300", fill: "currentColor", viewBox: "0 0 20 20", children: /* @__PURE__ */ jsx("path", { d: "M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" }) }, i)) }),
      /* @__PURE__ */ jsx("blockquote", { className: "text-2xl font-medium leading-relaxed text-white sm:text-3xl lg:text-4xl", children: '"Docket has transformed how our consulting team captures client commitments. We used to spend hours writing up meeting notes — now it just happens. Our clients love the instant follow-ups with clear action items."' }),
      /* @__PURE__ */ jsxs("div", { className: "mt-10 flex items-center justify-center gap-4", children: [
        /* @__PURE__ */ jsx("div", { className: "h-12 w-12 rounded-xl bg-gradient-to-br from-white/30 to-white/10 ring-2 ring-white/20 flex items-center justify-center text-lg font-bold text-white", children: "R" }),
        /* @__PURE__ */ jsxs("div", { className: "text-left", children: [
          /* @__PURE__ */ jsx("div", { className: "font-semibold text-white", children: "Rachel Kim" }),
          /* @__PURE__ */ jsx("div", { className: "text-sm text-indigo-200", children: "Managing Partner, Stratos Consulting" })
        ] })
      ] })
    ] })
  ] });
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
  return /* @__PURE__ */ jsxs("section", { id: "pricing", className: "relative py-24 sm:py-32 overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-white dark:bg-gray-950" }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-7xl px-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-2xl text-center", children: [
        /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50/60 px-4 py-1.5 text-sm font-semibold text-indigo-700 backdrop-blur-sm dark:border-indigo-900 dark:bg-indigo-950/40 dark:text-indigo-300", children: [
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
          "Pricing"
        ] }),
        /* @__PURE__ */ jsxs("h2", { className: "mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl dark:text-white", children: [
          "Simple,",
          " ",
          /* @__PURE__ */ jsx("span", { className: "text-gradient", children: "transparent pricing" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 text-lg leading-relaxed text-gray-500 dark:text-gray-400", children: "Start small and scale as your team grows. No hidden fees, no surprises." })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-20 grid gap-8 lg:grid-cols-3", children: plans.map((plan) => /* @__PURE__ */ jsxs("div", { className: `relative flex flex-col rounded-2xl p-8 transition-all duration-300 hover:scale-[1.02] ${plan.featured ? "bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 text-white shadow-2xl shadow-indigo-500/30 scale-[1.03] hover:scale-[1.05]" : "glass-card hover:shadow-xl"}`, children: [
        plan.featured && /* @__PURE__ */ jsx("span", { className: "absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-white/20 backdrop-blur-sm px-5 py-1.5 text-xs font-bold text-white border border-white/30", children: "Most popular" }),
        /* @__PURE__ */ jsx("h3", { className: `text-lg font-bold ${plan.featured ? "text-white" : "text-gray-900 dark:text-white"}`, children: plan.name }),
        /* @__PURE__ */ jsxs("div", { className: "mt-5 flex items-baseline gap-1.5", children: [
          /* @__PURE__ */ jsx("span", { className: `text-5xl font-extrabold tracking-tight ${plan.featured ? "text-white" : "text-gray-900 dark:text-white"}`, children: plan.price }),
          plan.period && /* @__PURE__ */ jsx("span", { className: `text-sm ${plan.featured ? "text-indigo-100" : "text-gray-400 dark:text-gray-500"}`, children: plan.period })
        ] }),
        /* @__PURE__ */ jsx("p", { className: `mt-3 text-sm leading-relaxed ${plan.featured ? "text-indigo-100" : "text-gray-500 dark:text-gray-400"}`, children: plan.description }),
        /* @__PURE__ */ jsx("ul", { className: "mt-8 flex-1 space-y-3.5", children: plan.features.map((f) => /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-3 text-sm", children: [
          /* @__PURE__ */ jsx("svg", { className: `h-4 w-4 flex-shrink-0 ${plan.featured ? "text-indigo-200" : "text-indigo-500"}`, fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 13l4 4L19 7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) }),
          /* @__PURE__ */ jsx("span", { className: plan.featured ? "text-indigo-50" : "text-gray-600 dark:text-gray-300", children: f })
        ] }, f)) }),
        /* @__PURE__ */ jsx("a", { href: "#waitlist", className: `mt-10 inline-flex items-center justify-center rounded-full px-8 py-3.5 text-sm font-semibold transition-all active:scale-95 ${plan.featured ? "bg-white text-indigo-700 shadow-lg hover:bg-indigo-50 hover:shadow-xl" : "border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 hover:border-gray-300 dark:border-gray-700 dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800"}`, children: plan.cta })
      ] }, plan.name)) })
    ] })
  ] });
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
  return /* @__PURE__ */ jsxs("section", { id: "waitlist", className: "relative py-24 sm:py-32 overflow-hidden", children: [
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600" }),
    /* @__PURE__ */ jsx("div", { className: "absolute inset-0 bg-grid-pattern opacity-10", style: {
      backgroundImage: "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
      backgroundSize: "60px 60px"
    } }),
    /* @__PURE__ */ jsx("div", { className: "absolute -top-40 -right-40 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" }),
    /* @__PURE__ */ jsx("div", { className: "absolute -bottom-40 -left-40 h-[400px] w-[400px] rounded-full bg-fuchsia-400/10 blur-3xl" }),
    /* @__PURE__ */ jsxs("div", { className: "relative mx-auto max-w-2xl px-6 text-center", children: [
      /* @__PURE__ */ jsxs("span", { className: "inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-white", children: [
        /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
        "Launching soon"
      ] }),
      /* @__PURE__ */ jsx("h2", { className: "mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl", children: "Get early access to Docket" }),
      /* @__PURE__ */ jsx("p", { className: "mt-5 text-lg leading-relaxed text-indigo-100", children: "Be the first to try Docket. Join the waitlist and we'll notify you when we launch." }),
      submitted ? /* @__PURE__ */ jsxs("div", { className: "mt-12 rounded-2xl border border-white/20 bg-white/10 p-10 backdrop-blur-sm", children: [
        /* @__PURE__ */ jsx("svg", { className: "mx-auto h-14 w-14 text-indigo-200", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
        /* @__PURE__ */ jsx("p", { className: "mt-5 text-2xl font-bold text-white", children: "You're on the list!" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-indigo-100", children: "We'll keep you posted on launch updates. Thanks for your interest in Docket." })
      ] }) : /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "mx-auto mt-12 flex max-w-md flex-col gap-3 sm:flex-row", children: [
        /* @__PURE__ */ jsx("input", { type: "email", required: true, placeholder: "you@company.com", value: email, onChange: (e) => setEmail(e.target.value), disabled: loading, className: "flex-1 rounded-full border border-white/20 bg-white/10 px-6 py-4 text-white placeholder-indigo-200/70 backdrop-blur-sm transition-all focus:border-white/40 focus:outline-none focus:ring-2 focus:ring-white/20 disabled:opacity-50" }),
        /* @__PURE__ */ jsxs("button", { type: "submit", disabled: loading, className: "group inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-indigo-700 shadow-xl transition-all hover:bg-indigo-50 hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100", children: [
          loading ? "Submitting..." : "Join the waitlist",
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4 transition-transform group-hover:translate-x-0.5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M5 12h14M12 5l7 7-7 7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) })
        ] }),
        error && /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-indigo-200", children: error })
      ] })
    ] })
  ] });
}
function Footer() {
  const footerLinks = {
    Product: ["Features", "Pricing", "Integrations", "Changelog"],
    Company: ["About", "Blog", "Careers", "Contact"],
    Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
    Resources: ["Help Center", "API Docs", "Status", "Community"]
  };
  return /* @__PURE__ */ jsx("footer", { className: "relative border-t border-gray-100 bg-white py-20 dark:border-gray-800 dark:bg-gray-950", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-6", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid gap-12 sm:grid-cols-2 lg:grid-cols-6", children: [
      /* @__PURE__ */ jsxs("div", { className: "lg:col-span-2", children: [
        /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2.5 group", children: [
          /* @__PURE__ */ jsx("div", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-sm font-bold text-white shadow-lg shadow-indigo-500/25 transition-all group-hover:scale-105", children: "D" }),
          /* @__PURE__ */ jsx("span", { className: "text-lg font-bold tracking-tight text-gray-900 dark:text-white", children: "Docket" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-4 max-w-xs text-sm leading-relaxed text-gray-500 dark:text-gray-400", children: "AI-powered meeting minutes for consulting teams and agencies. Never lose a decision or drop a follow-up again." }),
        /* @__PURE__ */ jsx("div", { className: "mt-6 flex items-center gap-4", children: ["twitter", "linkedin", "github"].map((social) => /* @__PURE__ */ jsx("a", { href: "#", className: "flex h-9 w-9 items-center justify-center rounded-lg bg-gray-100 text-gray-400 transition-all hover:bg-indigo-50 hover:text-indigo-600 dark:bg-gray-800 dark:text-gray-500 dark:hover:bg-indigo-950 dark:hover:text-indigo-400", "aria-label": social, children: /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" }) }) }, social)) })
      ] }),
      Object.entries(footerLinks).map(([category, links]) => /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "text-xs font-semibold uppercase tracking-[0.15em] text-gray-900 dark:text-white", children: category }),
        /* @__PURE__ */ jsx("ul", { className: "mt-5 space-y-3", children: links.map((link) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "text-sm text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: link }) }, link)) })
      ] }, category))
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "mt-16 flex flex-col items-center justify-between gap-4 border-t border-gray-100 pt-8 dark:border-gray-800 sm:flex-row", children: [
      /* @__PURE__ */ jsxs("p", { className: "text-sm text-gray-400 dark:text-gray-500", children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " Docket. All rights reserved."
      ] }),
      /* @__PURE__ */ jsx("a", { href: "https://cto.new", className: "text-sm text-gray-400 underline underline-offset-2 transition-colors hover:text-gray-600 dark:text-gray-500 dark:hover:text-gray-300", children: "Built with cto.new" })
    ] })
  ] }) });
}
export {
  Home as component
};
