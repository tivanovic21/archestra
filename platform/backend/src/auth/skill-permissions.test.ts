import { ADMIN_ROLE_NAME, MEMBER_ROLE_NAME } from "@archestra/shared";
import { describe, expect, test } from "@/test";
import { getSkillPermissionChecker } from "./skill-permissions";

describe("getSkillPermissionChecker", () => {
  test("admin role gets canRead and isAdmin", async ({
    makeUser,
    makeOrganization,
    makeMember,
  }) => {
    const user = await makeUser();
    const org = await makeOrganization();
    await makeMember(user.id, org.id, { role: ADMIN_ROLE_NAME });

    const checker = await getSkillPermissionChecker({
      userId: user.id,
      organizationId: org.id,
    });

    expect(checker.canRead).toBe(true);
    expect(checker.isAdmin).toBe(true);
  });

  test("member role gets canRead but not isAdmin by default", async ({
    makeUser,
    makeOrganization,
    makeMember,
  }) => {
    const user = await makeUser();
    const org = await makeOrganization();
    await makeMember(user.id, org.id, { role: MEMBER_ROLE_NAME });

    const checker = await getSkillPermissionChecker({
      userId: user.id,
      organizationId: org.id,
    });

    expect(checker.canRead).toBe(true);
    expect(checker.isAdmin).toBe(false);
  });

  test("custom role without skill:read is denied read", async ({
    makeUser,
    makeOrganization,
    makeMember,
    makeCustomRole,
  }) => {
    const user = await makeUser();
    const org = await makeOrganization();
    const role = await makeCustomRole(org.id, {
      role: "no_skill_access",
      permission: { agent: ["read"] },
    });
    await makeMember(user.id, org.id, { role: role.role });

    const checker = await getSkillPermissionChecker({
      userId: user.id,
      organizationId: org.id,
    });

    expect(checker.canRead).toBe(false);
    expect(checker.isAdmin).toBe(false);
  });
});
