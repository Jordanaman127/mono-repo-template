import { createApiClient } from "@repo/query";

export const api = createApiClient(
  process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000"
);
