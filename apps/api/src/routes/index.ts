import { Hono } from "hono";

const routes = new Hono()
  .get("/health", (c) => {
    return c.json({ status: "ok" });
  });

export default routes;
