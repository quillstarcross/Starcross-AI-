import { createAPIFileRoute } from "@tanstack/react-start/api";
import { getAuthUserFromRequest } from "~/lib/auth";

export const APIRoute = createAPIFileRoute("/api/auth/me")({
  GET: async ({ request }: { request: Request }) => {
    const user = await getAuthUserFromRequest(request);
    if (!user) {
      return new Response(JSON.stringify({ user: null }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    }
    return new Response(JSON.stringify({ user }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },
});
