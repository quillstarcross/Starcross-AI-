import { jsx, jsxs, Fragment } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { u as useAuth } from "./router-C5w-RNeV.js";
import { useState, useRef, useEffect } from "react";
function Nav() {
  const { user, loading, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  useEffect(() => {
    function handleClick(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, [menuOpen]);
  const handleLogout = async () => {
    await logout();
  };
  return /* @__PURE__ */ jsx("header", { className: "fixed inset-x-0 top-0 z-50 border-b border-gray-100 bg-white/80 backdrop-blur-lg dark:border-gray-800 dark:bg-gray-950/80", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center justify-between px-6 py-4", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2", children: [
      /* @__PURE__ */ jsx("div", { className: "flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-sm font-bold text-white", children: "D" }),
      /* @__PURE__ */ jsx("span", { className: "text-lg font-bold tracking-tight text-gray-900 dark:text-white", children: "Docket" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "flex items-center gap-4", children: loading ? /* @__PURE__ */ jsx("div", { className: "h-8 w-20 animate-pulse rounded-full bg-gray-200 dark:bg-gray-800" }) : user ? /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/dashboard",
          className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",
          children: "Dashboard"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/meetings/new",
          className: "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500",
          children: "New Meeting"
        }
      ),
      /* @__PURE__ */ jsxs("div", { className: "relative ml-2", ref: menuRef, children: [
        /* @__PURE__ */ jsxs(
          "button",
          {
            onClick: () => setMenuOpen(!menuOpen),
            className: "flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700",
            children: [
              /* @__PURE__ */ jsx("span", { className: "flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-900 dark:text-indigo-300", children: user.name.charAt(0).toUpperCase() }),
              /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: user.name }),
              /* @__PURE__ */ jsx(
                "svg",
                {
                  className: `h-3.5 w-3.5 text-gray-400 transition-transform ${menuOpen ? "rotate-180" : ""}`,
                  fill: "none",
                  stroke: "currentColor",
                  viewBox: "0 0 24 24",
                  children: /* @__PURE__ */ jsx(
                    "path",
                    {
                      d: "M19 9l-7 7-7-7",
                      strokeLinecap: "round",
                      strokeLinejoin: "round",
                      strokeWidth: 2
                    }
                  )
                }
              )
            ]
          }
        ),
        menuOpen && /* @__PURE__ */ jsxs("div", { className: "absolute right-0 mt-2 w-56 rounded-xl border border-gray-100 bg-white py-1 shadow-lg dark:border-gray-800 dark:bg-gray-900", children: [
          /* @__PURE__ */ jsxs("div", { className: "border-b border-gray-100 px-4 py-3 dark:border-gray-800", children: [
            /* @__PURE__ */ jsx("p", { className: "text-sm font-semibold text-gray-900 dark:text-white", children: user.name }),
            /* @__PURE__ */ jsx("p", { className: "text-xs text-gray-500 dark:text-gray-400", children: user.email })
          ] }),
          /* @__PURE__ */ jsxs(
            "button",
            {
              onClick: handleLogout,
              className: "flex w-full items-center gap-2 px-4 py-2.5 text-sm text-gray-700 transition-colors hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-800",
              children: [
                /* @__PURE__ */ jsx(
                  "svg",
                  {
                    className: "h-4 w-4",
                    fill: "none",
                    stroke: "currentColor",
                    viewBox: "0 0 24 24",
                    children: /* @__PURE__ */ jsx(
                      "path",
                      {
                        d: "M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1",
                        strokeLinecap: "round",
                        strokeLinejoin: "round",
                        strokeWidth: 1.5
                      }
                    )
                  }
                ),
                "Sign out"
              ]
            }
          )
        ] })
      ] })
    ] }) : /* @__PURE__ */ jsxs(Fragment, { children: [
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/login",
          className: "text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 dark:text-gray-400 dark:hover:text-white",
          children: "Sign in"
        }
      ),
      /* @__PURE__ */ jsx(
        Link,
        {
          to: "/signup",
          className: "rounded-full bg-indigo-600 px-4 py-1.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-500",
          children: "Get started"
        }
      )
    ] }) })
  ] }) });
}
export {
  Nav as N
};
