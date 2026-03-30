import { queryOptions } from "@tanstack/react-query";
import type { ApiClient } from "./client";
import { queryKeys } from "./keys";

export const healthQueries = {
  check: (api: ApiClient) =>
    queryOptions({
      queryKey: queryKeys.health.check(),
      queryFn: async () => {
        const res = await api.api.health.$get();
        return res.json();
      },
    }),
};
