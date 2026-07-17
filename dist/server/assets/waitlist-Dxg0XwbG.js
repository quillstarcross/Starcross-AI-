import { c as createServerRpc, s as sql } from "./db-Dt2I6Gya.js";
import { c as createServerFn } from "../server.js";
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
const submitWaitlist_createServerFn_handler = createServerRpc({
  id: "4f4d334f790652fbb831a06f304e1ac455bb800265a36c241c8f0bd2da1eabdd",
  name: "submitWaitlist",
  filename: "src/lib/waitlist.ts"
}, (opts) => submitWaitlist.__executeServer(opts));
const submitWaitlist = createServerFn({
  method: "POST"
}).validator((d) => d).handler(submitWaitlist_createServerFn_handler, async ({
  data
}) => {
  const email = data.email.trim().toLowerCase();
  if (!email) {
    return {
      error: "Email is required"
    };
  }
  try {
    const client = sql();
    await client`insert into waitlist (email) values (${email})`;
    return {
      success: true,
      message: "You're on the list!"
    };
  } catch (err) {
    const message = err instanceof Error && err.message.includes("duplicate key") ? "You're already on the waitlist!" : "Something went wrong. Please try again.";
    return {
      error: message
    };
  }
});
export {
  submitWaitlist_createServerFn_handler
};
