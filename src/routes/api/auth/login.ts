import { createAPIFileRoute } from "@tanstack/react-start/api";
import { verifyPassword, createToken, setTokenCookie } from "~/lib/auth";
import { sql } from "~/db";

export const APIRoute = createAPIFileRoute("/api/auth/login")({
  POST: async ({ request }: { request: Request }) => {
    try {
      const body = (await request.json()) as {
        email?: string;
        password?: string;
      };
      const email = body.email?.trim().toLowerCase();
      const password = body.password;

      if (!email || !password) {
        return new Response(
          JSON.stringify({ error: "Email and password are required" }),
          { status: 400, headers: { "Content-Type": "application/json" } },
        );
      }

      const client = sql();
      const rows = await client`
        select id, email, name, password_hash from users where email = ${email}
      `;

      if (rows.length === 0) {
        return new Response(
          JSON.stringify({ error: "Invalid email or password" }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        );
      }

      const user = rows[0] as {
        id: string;
        email: string;
        name: string;
        password_hash: string;
      };

      const valid = await verifyPassword(password, user.password_hash);
      if (!valid) {
        return new Response(
          JSON.stringify({ error: "Invalid email or password" }),
          { status: 401, headers: { "Content-Type": "application/json" } },
        );
      }

      const token = await createToken({ userId: user.id, email: user.email });

      return new Response(
        JSON.stringify({
          success: true,
          userId: user.id,
          email: user.email,
          name: user.name,
        }),
        {
          status: 200,
          headers: {
            "Content-Type": "application/json",
            "Set-Cookie": setTokenCookie(token),
          },
        },
      );
    } catch (err) {
      console.error("[auth] login error:", err);
      return new Response(
        JSON.stringify({ error: "Something went wrong. Please try again." }),
        { status: 500, headers: { "Content-Type": "application/json" } },
      );
    }
  },
});
