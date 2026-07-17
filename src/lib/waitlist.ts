import { createServerFn } from "@tanstack/react-start";
import { sql } from "~/db";

export const submitWaitlist = createServerFn({ method: "POST" })
  .validator((d: { email: string }) => d)
  .handler(async ({ data }) => {
    const email = data.email.trim().toLowerCase();
    if (!email) {
      return { error: "Email is required" };
    }
    try {
      const client = sql();
      await client`insert into waitlist (email) values (${email})`;
      return { success: true, message: "You're on the list!" };
    } catch (err) {
      const message =
        err instanceof Error && err.message.includes("duplicate key")
          ? "You're already on the waitlist!"
          : "Something went wrong. Please try again.";
      return { error: message };
    }
  });