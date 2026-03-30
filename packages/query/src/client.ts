import { hc } from "hono/client";
import type { AppType } from "@repo/api";

export type ApiClient = ReturnType<typeof hc<AppType>>;

export function createApiClient(baseUrl: string): ApiClient {
  return hc<AppType>(baseUrl);
}
