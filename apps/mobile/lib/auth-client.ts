import { createAuthClient } from "better-auth/react";
import { expoClient } from "@better-auth/expo/client";
import { organizationClient, adminClient } from "better-auth/client/plugins";
import * as SecureStore from "expo-secure-store";

export const authClient = createAuthClient({
  baseURL: process.env.EXPO_PUBLIC_API_URL || "http://localhost:3000",
  plugins: [
    expoClient({
      scheme: "project",
      storagePrefix: "project",
      storage: SecureStore,
    }),
    organizationClient(),
    adminClient(),
  ],
});

export const { useSession, signIn, signUp, signOut, organization } = authClient;
