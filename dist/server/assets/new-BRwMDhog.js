import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState } from "react";
import { c as createSsrRpc } from "./router-BC7tbB_3.js";
import { c as createServerFn } from "../server.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
const generateMinutes = createServerFn({
  method: "POST"
}).validator((d) => d).handler(createSsrRpc("49a876b64236040b988cb5b51043ff198efa4eb5ea24e8d39fd1547a73f1297f"));
function NewMeeting() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [transcript, setTranscript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim() || !transcript.trim()) return;
    setLoading(true);
    setError("");
    try {
      const result = await generateMinutes({
        data: {
          title: title.trim(),
          transcript_text: transcript.trim()
        }
      });
      if (result.error) {
        throw new Error(result.error);
      }
      navigate({
        to: "/meetings/$id",
        params: {
          id: result.id
        }
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-dvh bg-gray-50/50 dark:bg-gray-950", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-3xl px-6 pt-28 pb-16", children: [
      /* @__PURE__ */ jsx("div", { className: "mb-8", children: /* @__PURE__ */ jsxs(Link, { to: "/dashboard", className: "inline-flex items-center gap-1.5 text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: [
        /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M15 19l-7-7 7-7", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) }),
        "Back to dashboard"
      ] }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h1", { className: "text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white", children: "New Meeting" }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-gray-600 dark:text-gray-400", children: "Paste your meeting transcript and Docket will generate polished minutes with action items." })
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "mt-8 space-y-6", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "title", className: "block text-sm font-semibold text-gray-900 dark:text-white", children: "Meeting Title" }),
          /* @__PURE__ */ jsx("input", { id: "title", type: "text", required: true, placeholder: "e.g. Sprint Planning — Week 42", value: title, onChange: (e) => setTitle(e.target.value), disabled: loading, className: "mt-1.5 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-900" })
        ] }),
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("label", { htmlFor: "transcript", className: "block text-sm font-semibold text-gray-900 dark:text-white", children: "Transcript Text" }),
          /* @__PURE__ */ jsx("textarea", { id: "transcript", required: true, rows: 14, placeholder: "Paste your meeting transcript here...\n\nAlice: Let's review the Q3 goals\nBob: We hit 85% of our targets\nAlice: Great, let's set the priorities for Q4\nBob: I'll follow up with the design team by Friday\nCarol: Action item: update the roadmap by next week", value: transcript, onChange: (e) => setTranscript(e.target.value), disabled: loading, className: "mt-1.5 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 placeholder-gray-400 transition-all focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100 dark:border-gray-700 dark:bg-gray-900 dark:text-white dark:placeholder-gray-500 dark:focus:border-indigo-500 dark:focus:ring-indigo-900" })
        ] }),
        error && /* @__PURE__ */ jsx("div", { className: "rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-red-800 dark:bg-red-950 dark:text-red-300", children: error }),
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("button", { type: "submit", disabled: loading, className: "inline-flex items-center gap-2 rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50", children: loading ? /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsxs("svg", { className: "h-4 w-4 animate-spin", fill: "none", viewBox: "0 0 24 24", children: [
              /* @__PURE__ */ jsx("circle", { className: "opacity-25", cx: "12", cy: "12", r: "10", stroke: "currentColor", strokeWidth: "4" }),
              /* @__PURE__ */ jsx("path", { className: "opacity-75", fill: "currentColor", d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" })
            ] }),
            "Generating Minutes..."
          ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
            /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M13 10V3L4 14h7v7l9-11h-7z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) }),
            "Generate Minutes"
          ] }) }),
          /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "text-sm font-medium text-gray-500 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Cancel" })
        ] })
      ] })
    ] })
  ] });
}
function Nav() {
  return /* @__PURE__ */ jsx("header", { className: "fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white", children: "D" }),
      /* @__PURE__ */ jsx("span", { className: "text-lg font-bold tracking-tight text-gray-900 dark:text-white", children: "Docket" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
      /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white", children: "Dashboard" }),
      /* @__PURE__ */ jsx(Link, { to: "/meetings/new", className: "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500", children: "New Meeting" })
    ] })
  ] }) });
}
export {
  NewMeeting as component
};
