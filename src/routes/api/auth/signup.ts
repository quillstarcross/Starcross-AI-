import { createAPIFileRoute } from "@tanstack/react-start/api";
import { hashPassword, createToken, setTokenCookie } from "~/lib/auth";
import { sql } from "~/db";

export const APIRoute = createAPIFileRoute("/api/auth/signup")({
  POST: async ({ request }: { request: Request }) => {
    try {
      const body = (await request.json()) as {
        email?: string;
        name?: string;
        password?: string;
      };
      const email = body.email?.trim().toLowerCase();
      const name = body.name?.trim();
      const password = body.password;

      if (!email) {
        return new Response(JSON.stringify({ error: "Email is required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (!name) {
        return new Response(JSON.stringify({ error: "Name is required" }), {
          status: 400,
          headers: { "Content-Type": "application/json" },
        });
      }
      if (!password || password.length < 8) {
        return new Response(
          JSON.stringify({ error: "Password must be at least 8 characters" }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      const client = sql();

      // Check if user already exists
      const existing = await client`
        select id from users where email = ${email}
      `;
      if (existing.length > 0) {
        return new Response(
          JSON.stringify({ error: "An account with this email already exists" }),
          { status: 409, headers: { "Content-Type": "application/json" } },
        );
      }

      const passwordHash = await hashPassword(password);

      const result = await client`
        insert into users (email, name, password_hash)
        values (${email}, ${name}, ${passwordHash})
        returning id
      `;

      const userId = (result[0] as { id: string }).id;
      const token = await createToken({ userId, email });

      return new Response(JSON.stringify({ success: true, userId, email, name }), {
        status: 201,
        headers: {
          "Content-Type": "application/json",
          "Set-Cookie": setTokenCookie(token),
        },
      });
    } catch (err) {
      console.error("[auth] signup error:", err);
      return new Response(
        JSON.stringify({ error: "Something went wrong. Please try again." }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }
  },
});
