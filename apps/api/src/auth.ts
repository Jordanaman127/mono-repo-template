import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { admin } from "better-auth/plugins/admin";
import { organization } from "better-auth/plugins/organization";
import { expo } from "@better-auth/expo";
import { db } from "@repo/database";
import {
  accessControl,
  adminAc,
  ownerAc,
  memberAc,
} from "@repo/shared/permissions";

const isDevelopment = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env?.NODE_ENV === "development";

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    organization({
      ac: accessControl,
      roles: {
        admin: adminAc,
        owner: ownerAc,
        member: memberAc,
      },
      async sendInvitationEmail(data) {
        // TODO: implement invitation email sending
        console.log("Invitation email:", data);
      },
    }),
    admin(),
    expo(),
  ],
  trustedOrigins: [
    "http://localhost:3001",
    "project://",
    ...(isDevelopment ? ["exp://", "exp://**"] : []),
  ],
});

export type Auth = typeof auth;
