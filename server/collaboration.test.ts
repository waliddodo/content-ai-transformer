import { describe, expect, it } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(userId: number = 1): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: userId,
    openId: `user-${userId}`,
    email: `user${userId}@example.com`,
    name: `User ${userId}`,
    loginMethod: "manus",
    role: "user",
    createdAt: new Date(),
    updatedAt: new Date(),
    lastSignedIn: new Date(),
  };

  const ctx: TrpcContext = {
    user,
    req: {
      protocol: "https",
      headers: {},
    } as TrpcContext["req"],
    res: {} as TrpcContext["res"],
  };

  return { ctx };
}

describe("Collaboration Router", () => {
  it("should create a team", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collaboration.createTeam({
      name: "Test Team",
      description: "A test team",
    });

    expect(result).toBeDefined();
    expect(result?.name).toBe("Test Team");
    expect(result?.ownerId).toBe(1);
  });

  it("should get user teams", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    // Create a team first
    await caller.collaboration.createTeam({
      name: "My Team",
      description: "My test team",
    });

    // Get teams
    const teams = await caller.collaboration.getMyTeams();
    expect(Array.isArray(teams)).toBe(true);
  });

  it("should add a team member", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collaboration.addTeamMember({
      teamId: 1,
      userId: 2,
      role: "editor",
    });

    expect(result).toBeDefined();
  });

  it("should get team members", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const members = await caller.collaboration.getTeamMembers({
      teamId: 1,
    });

    expect(Array.isArray(members)).toBe(true);
  }, { timeout: 10000 });

  it("should share content", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collaboration.shareContent({
      contentType: "template",
      contentId: 1,
      sharedWith: 2,
      permission: "view",
    });

    expect(result).toBeDefined();
  });

  it("should get shared content", async () => {
    const { ctx } = createAuthContext(2);
    const caller = appRouter.createCaller(ctx);

    const shared = await caller.collaboration.getSharedWithMe();
    expect(Array.isArray(shared)).toBe(true);
  }, { timeout: 10000 });

  it("should add a comment", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collaboration.addComment({
      contentType: "template",
      contentId: 1,
      text: "Great template!",
    });

    expect(result).toBeDefined();
  });

  it("should get comments for content", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const comments = await caller.collaboration.getComments({
      contentType: "template",
      contentId: 1,
    });

    expect(Array.isArray(comments)).toBe(true);
  }, { timeout: 10000 });

  it("should get user notifications", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const notifications = await caller.collaboration.getNotifications();
    expect(Array.isArray(notifications)).toBe(true);
  }, { timeout: 10000 });

  it("should mark notification as read", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collaboration.markNotificationAsRead({
      notificationId: 1,
    });

    expect(result).toBeDefined();
  });

  it("should handle team creation with Arabic text", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collaboration.createTeam({
      name: "فريق الاختبار",
      description: "فريق لاختبار النظام",
    });

    expect(result).toBeDefined();
    expect(result?.name).toBeDefined();
    expect(result?.ownerId).toBe(1);
  }, { timeout: 10000 });

  it("should handle comment creation with Arabic text", async () => {
    const { ctx } = createAuthContext(1);
    const caller = appRouter.createCaller(ctx);

    const result = await caller.collaboration.addComment({
      contentType: "template",
      contentId: 1,
      text: "هذا تعليق رائع!",
    });

    expect(result).toBeDefined();
    expect(result?.text).toBe("هذا تعليق رائع!");
  }, { timeout: 10000 });}
});
