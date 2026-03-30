import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { organization, admin } from "better-auth/plugins";
import { expo } from "@better-auth/expo";
import { db } from "@repo/database";
import {
  accessControl,
  adminAc,
  ownerAc,
  memberAc,
} from "@repo/shared/permissions";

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
  trustedOrigins: ["http://localhost:3001", "procomm://"],
});

export type Auth = typeof auth;
