import { createAccessControl } from "better-auth/plugins/access";

const statement = createAccessControl({
  organization: ["create", "update", "delete"],
  member: ["create", "update", "delete"],
  invitation: ["create", "cancel"],
});

export const accessControl = statement;

export const adminAc = statement.newRole({
  organization: ["create", "update", "delete"],
  member: ["create", "update", "delete"],
  invitation: ["create", "cancel"],
});

export const ownerAc = statement.newRole({
  organization: ["create", "update", "delete"],
  member: ["create", "update", "delete"],
  invitation: ["create", "cancel"],
});

export const memberAc = statement.newRole({
  organization: ["update"],
  member: [],
  invitation: [],
});
