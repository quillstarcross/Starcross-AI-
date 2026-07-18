import { createAPIFileRoute } from "@tanstack/react-start/api";
import { clearTokenCookie } from "~/lib/auth";

export const APIRoute = createAPIFileRoute("/api/auth/logout")({
  POST: async () => {
    return new Response(JSON.stringify({ success: true }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Set-Cookie": clearTokenCookie(),
      },
    });
  },
});
