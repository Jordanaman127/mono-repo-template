import { createApiClient } from "@repo/query";

export const api = createApiClient(
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000"
);
