import { c as createServerRpc, s as sql } from "./db-CgjnchFn.js";
import { c as createServerFn } from "../server.js";
import { g as getAuthUser } from "./auth-Di8L4WeY.js";
import "@neondatabase/serverless";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "react";
import "@tanstack/react-router";
import "react/jsx-runtime";
import "@tanstack/react-router/ssr/server";
import "jose";
import "bcryptjs";
const getMeetings_createServerFn_handler = createServerRpc({
  id: "3e636e8956deab333fab4f66dc57b299c4f6d51a102ddb6522871b940d423636",
  name: "getMeetings",
  filename: "src/routes/dashboard.tsx"
}, (opts) => getMeetings.__executeServer(opts));
const getMeetings = createServerFn().handler(getMeetings_createServerFn_handler, async () => {
  const user = await getAuthUser();
  if (!user) throw new Error("Unauthorized");
  const client = sql();
  const rows = await client`
    select id, title, date, status, action_items, created_at
    from meetings
    where user_id = ${user.id}
    order by date desc nulls last, created_at desc
  `;
  return rows.map((r) => ({
    id: r.id,
    title: r.title,
    date: r.date ? String(r.date) : null,
    status: r.status ?? "draft",
    actionItemCount: Array.isArray(r.action_items) ? r.action_items.length : 0,
    createdAt: String(r.created_at)
  }));
});
export {
  getMeetings_createServerFn_handler
};
