import { jwtVerify } from "jose";
import "bcryptjs";
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "docket-dev-secret-change-in-production"
);
const COOKIE_NAME = "docket_token";
async function verifyToken(token) {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    const sub = payload.sub;
    const email = payload.email;
    if (!sub || !email) return null;
    return { userId: sub, email };
  } catch {
    return null;
  }
}
async function getAuthUser() {
  const [{ getCookie }, { sql }] = await Promise.all([
    import("./server-Ha26MWu9.js"),
    import("./db-CgjnchFn.js").then((n) => n.d)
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
  const user = rows[0];
  return { id: user.id, email: user.email, name: user.name };
}
export {
  getAuthUser as g
};
