import { createAPIFileRoute } from "@tanstack/react-start/api";
import { sql } from "~/db";

export const APIRoute = createAPIFileRoute("/api/waitlist")({
  POST: async ({ request }: { request: Request }) => {
    try {
      const body = (await request.json()) as { email?: string };
      const email = body.email?.trim().toLowerCase();

      if (!email) {
        return new Response(JSON.stringify({ error: "Email is required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }

      const client = sql();
      await client`insert into waitlist (email) values (${email})`;

      return new Response(
        JSON.stringify({ success: true, message: "You're on the list!" }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        },
      );
    } catch (err) {
      // Handle duplicate email gracefully
      const message =
        err instanceof Error && err.message.includes("duplicate key")
          ? "You're already on the waitlist!"
          : "Something went wrong. Please try again.";

      return new Response(JSON.stringify({ error: message }), {
        status: 409,
        headers: { "Content-Type": "application/json" },
      });
    }
  },
});