export const queryKeys = {
  auth: {
    all: ["auth"] as const,
    session: () => [...queryKeys.auth.all, "session"] as const,
  },
  organizations: {
    all: ["organizations"] as const,
    list: () => [...queryKeys.organizations.all, "list"] as const,
    detail: (id: string) =>
      [...queryKeys.organizations.all, "detail", id] as const,
    members: (orgId: string) =>
      [...queryKeys.organizations.all, "members", orgId] as const,
  },
  health: {
    all: ["health"] as const,
    check: () => [...queryKeys.health.all, "check"] as const,
  },
};
