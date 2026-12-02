import { Hono } from "hono";
import { cors } from "hono/cors";
import { logger } from "hono/logger";
import { HTTPException } from "hono/http-exception";
import { auth } from "./auth";
import routes from "./routes";

const configuredCorsOrigins = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env?.CORS_ORIGIN;

const corsOrigins = [
  ...new Set([
    "http://localhost:3001",
    "project://",
    ...(configuredCorsOrigins ?? "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  ]),
];

const app = new Hono()
  .use(logger())
  .use(
    cors({
      origin: corsOrigins,
      credentials: true,
    }),
  )
  .onError((err, c) => {
    if (err instanceof HTTPException) {
      return c.json({ error: err.message }, err.status);
    }
    console.error(err);
    return c.json({ error: "Internal Server Error" }, 500);
  })
  .on(["POST", "GET"], "/api/auth/**", (c) => {
    return auth.handler(c.req.raw);
  })
  .route("/api", routes);

export type AppType = typeof app;

export default {
  port: 3000,
  fetch: app.fetch,
};
