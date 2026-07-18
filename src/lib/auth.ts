import { SignJWT, jwtVerify } from "jose";
import bcrypt from "bcryptjs";

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

/** Must be set in production via JWT_SECRET env var. */
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "docket-dev-secret-change-in-production",
);

export const COOKIE_NAME = "docket_token";
const TOKEN_MAX_AGE_SEC = 60 * 60 * 24 * 7; // 7 days

// ---------------------------------------------------------------------------
// Password helpers
// ---------------------------------------------------------------------------

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

// ---------------------------------------------------------------------------
// JWT helpers
// ---------------------------------------------------------------------------

export async function createToken(payload: {
  userId: string;
  email: string;
}): Promise<string> {
  return new SignJWT({ sub: payload.userId, email: payload.email })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${TOKEN_MAX_AGE_SEC}s`)
    .sign(JWT_SECRET);
}

export async function verifyToken(
  token: string,
): Promise<{ userId: string; email: string } | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const sub = payload.sub as string | undefined;
    const email = payload.email as string | undefined;
    if (!sub || !email) return null;
    return { userId: sub, email };
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Cookie helpers
// ---------------------------------------------------------------------------

/** Parse the auth cookie from a raw Cookie header string. */
export function getTokenFromCookieHeader(cookieHeader: string | null): string | null {
  if (!cookieHeader) return null;
  const match = cookieHeader.match(
    new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]*)`),
  );
  return match ? match[1] : null;
}

/** Build a Set-Cookie header value for the auth token. */
export function setTokenCookie(token: string, maxAgeSec = TOKEN_MAX_AGE_SEC): string {
  const maxAge = Math.floor(maxAgeSec);
  return `${COOKIE_NAME}=${token}; HttpOnly; Path=/; Max-Age=${maxAge}; SameSite=Lax; Secure`;
}

/** Build a Set-Cookie header that clears the auth cookie. */
export function clearTokenCookie(): string {
  return `${COOKIE_NAME}=; HttpOnly; Path=/; Max-Age=0; SameSite=Lax; Secure`;
}

// ---------------------------------------------------------------------------
// Auth user type
// ---------------------------------------------------------------------------

export type AuthUser = { id: string; email: string; name: string };

// ---------------------------------------------------------------------------
// Server-function-compatible auth (reads cookie from h3 event)
// ---------------------------------------------------------------------------

/**
 * Get the authenticated user inside a server function handler.
 * Uses TanStack Start's h3-based getCookie to read the session token,
 * verifies the JWT, and fetches the user from the database.
 *
 * Returns null if no valid session exists.
 *
 * Usage (inside a createServerFn handler):
 *   const user = await getAuthUser();
 *   if (!user) throw new Error("Unauthorized");
 */
export async function getAuthUser(): Promise<AuthUser | null> {
  // These imports must be dynamic — the modules are server-only.
  const [{ getCookie }, { sql }] = await Promise.all([
    import("@tanstack/react-start/server"),
    import("~/db"),
  ]);

  const token = getCookie(COOKIE_NAME);
  if (!token) return null;

  const payload = await verifyToken(token);
  if (!payload) return null;

  const client = sql();
  const rows = await client`
    select id, email, name from users where id = ${payload.userId}
  `;

  if (rows.length === 0) return null;

  const user = rows[0] as { id: string; email: string; name: string };
  return { id: user.id, email: user.email, name: user.name };
}

// ---------------------------------------------------------------------------
// API-route-compatible auth (reads cookie from web Request)
// ---------------------------------------------------------------------------

/**
 * Same as getAuthUser but works from createAPIFileRoute handlers that receive
 * a web Request object.
 */
export async function getAuthUserFromRequest(
  request: Request,
): Promise<AuthUser | null> {
  const { sql } = await import("~/db");

  const cookieHeader = request.headers.get("cookie");
  const token = getTokenFromCookieHeader(cookieHeader);
  if (!token) return null;

  const payload = await verifyToken(token);
  if (!payload) return null;

  const client = sql();
  const rows = await client`
    select id, email, name from users where id = ${payload.userId}
  `;

  if (rows.length === 0) return null;

  const user = rows[0] as { id: string; email: string; name: string };
  return { id: user.id, email: user.email, name: user.name };
}
