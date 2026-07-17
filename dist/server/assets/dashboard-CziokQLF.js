import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { R as Route } from "./router-BC7tbB_3.js";
import "../server.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router/ssr/server";
function Dashboard() {
  const meetings = Route.useLoaderData();
  return /* @__PURE__ */ jsxs("div", { className: "min-h-dvh bg-gray-50/50 dark:bg-gray-950", children: [
    /* @__PURE__ */ jsx(Nav, {}),
    /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-5xl px-6 pt-28 pb-16", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex items-center justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white", children: "Dashboard" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-gray-600 dark:text-gray-400", children: "Your meeting minutes, all in one place." })
        ] }),
        /* @__PURE__ */ jsxs(Link, { to: "/meetings/new", className: "inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500 hover:shadow-md active:scale-[0.98]", children: [
          /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M12 4v16m8-8H4", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 2 }) }),
          "New Meeting"
        ] })
      ] }),
      meetings.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "mt-12 rounded-2xl border border-dashed border-gray-200 bg-white p-12 text-center dark:border-gray-800 dark:bg-gray-900", children: [
        /* @__PURE__ */ jsx("svg", { className: "mx-auto h-12 w-12 text-gray-300 dark:text-gray-600", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
        /* @__PURE__ */ jsx("h2", { className: "mt-4 text-lg font-semibold text-gray-900 dark:text-white", children: "No meetings yet" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-gray-600 dark:text-gray-400", children: "Create your first meeting to generate AI-powered minutes." }),
        /* @__PURE__ */ jsx(Link, { to: "/meetings/new", className: "mt-6 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500", children: "Create a meeting" })
      ] }) : /* @__PURE__ */ jsx("div", { className: "mt-8 space-y-4", children: meetings.map((meeting) => /* @__PURE__ */ jsx(Link, { to: "/meetings/$id", params: {
        id: meeting.id
      }, className: "group block rounded-2xl border border-gray-100 bg-white p-6 transition-all hover:border-indigo-100 hover:shadow-md dark:border-gray-800 dark:bg-gray-900 dark:hover:border-indigo-900", children: /* @__PURE__ */ jsxs("div", { className: "flex items-start justify-between", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
          /* @__PURE__ */ jsx("h3", { className: "text-lg font-bold text-gray-900 group-hover:text-indigo-600 dark:text-white dark:group-hover:text-indigo-400", children: meeting.title }),
          /* @__PURE__ */ jsxs("div", { className: "mt-2 flex flex-wrap items-center gap-4 text-sm text-gray-500 dark:text-gray-400", children: [
            meeting.date && /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
              new Date(meeting.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric"
              })
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1.5", children: [
              /* @__PURE__ */ jsx("svg", { className: "h-4 w-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ jsx("path", { d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: 1.5 }) }),
              meeting.actionItemCount,
              " action item",
              meeting.actionItemCount !== 1 ? "s" : ""
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("span", { className: `inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${meeting.status === "completed" ? "bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300" : meeting.status === "processing" ? "bg-yellow-100 text-yellow-700 dark:bg-yellow-950 dark:text-yellow-300" : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"}`, children: meeting.status.charAt(0).toUpperCase() + meeting.status.slice(1) })
      ] }) }, meeting.id)) })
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
      /* @__PURE__ */ jsx(Link, { to: "/dashboard", className: "text-sm font-medium text-indigo-600 dark:text-indigo-400", children: "Dashboard" }),
      /* @__PURE__ */ jsx(Link, { to: "/meetings/new", className: "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500", children: "New Meeting" })
    ] })
  ] }) });
}
export {
  Dashboard as component
};
