export const organizationRoles = ["owner", "admin", "member"] as const;

export type OrganizationRole = (typeof organizationRoles)[number];

const roleRank: Record<OrganizationRole, number> = {
  member: 1,
  admin: 2,
  owner: 3,
};

export function isOrganizationRole(value: string): value is OrganizationRole {
  return organizationRoles.some((role) => role === value);
}

export function canManageOrganization(role: OrganizationRole): boolean {
  return roleRank[role] >= roleRank.admin;
}

export function canManageMembers(role: OrganizationRole): boolean {
  return role === "owner" || role === "admin";
}
