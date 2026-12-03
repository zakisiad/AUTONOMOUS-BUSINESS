import { describe, expect, it } from "vitest";
import {
  canManageMembers,
  canManageOrganization,
  isOrganizationRole,
} from "./roles";

describe("organization roles", () => {
  it("accepts only the supported roles", () => {
    expect(isOrganizationRole("owner")).toBe(true);
    expect(isOrganizationRole("admin")).toBe(true);
    expect(isOrganizationRole("member")).toBe(true);
    expect(isOrganizationRole("superuser")).toBe(false);
  });

  it("restricts organization management to admins and owners", () => {
    expect(canManageOrganization("owner")).toBe(true);
    expect(canManageOrganization("admin")).toBe(true);
    expect(canManageOrganization("member")).toBe(false);
  });

  it("allows owner and admin to manage membership", () => {
    expect(canManageMembers("owner")).toBe(true);
    expect(canManageMembers("admin")).toBe(true);
    expect(canManageMembers("member")).toBe(false);
  });
});
