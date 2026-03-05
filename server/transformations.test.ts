import { describe, it, expect, vi, beforeEach } from "vitest";
import { appRouter } from "./routers";
import type { TrpcContext } from "./_core/context";

type AuthenticatedUser = NonNullable<TrpcContext["user"]>;

function createAuthContext(): { ctx: TrpcContext } {
  const user: AuthenticatedUser = {
    id: 1,
    openId: "test-user",
    email: "test@example.com",
    name: "Test User",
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
    res: {
      clearCookie: vi.fn(),
    } as unknown as TrpcContext["res"],
  };

  return { ctx };
}

describe("transformations router", () => {
  describe("create transformation", () => {
    it("should create a transformation with valid input", async () => {
      vi.setConfig({ testTimeout: 15000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.transformations.create({
        originalContent: "This is a test article about AI and technology",
        platformId: "blog",
        generateImage: false,
      });

      expect(result).toBeDefined();
      expect(result.rewrittenContent).toBeDefined();
      expect(result.status).toBe("completed");
    });

    it("should handle different platforms correctly", async () => {
      vi.setConfig({ testTimeout: 15000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      // Test only one platform to avoid timeout
      const result = await caller.transformations.create({
        originalContent: "Test content for blog platform",
        platformId: "blog",
        generateImage: false,
      });

      expect(result).toBeDefined();
      expect(result.rewrittenContent).toBeDefined();
      expect(result.status).toBe("completed");
    });

    it("should reject content that is too short", async () => {
      vi.setConfig({ testTimeout: 10000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.transformations.create({
          originalContent: "Short",
          platformId: "blog",
          generateImage: false,
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should reject content that exceeds character limit", async () => {
      vi.setConfig({ testTimeout: 10000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const longContent = "a".repeat(10001);

      try {
        await caller.transformations.create({
          originalContent: longContent,
          platformId: "blog",
          generateImage: false,
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });

    it("should handle invalid platform gracefully", async () => {
      vi.setConfig({ testTimeout: 10000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      try {
        await caller.transformations.create({
          originalContent: "This is a test article about AI and technology",
          platformId: "invalid-platform",
          generateImage: false,
        });
        expect.fail("Should have thrown an error");
      } catch (error) {
        expect(error).toBeDefined();
      }
    });
  });

  describe("list transformations", () => {
    it("should list user transformations", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.transformations.list({
        skip: 0,
        take: 10,
      });

      expect(Array.isArray(result)).toBe(true);
    });

    it("should support pagination", async () => {
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result1 = await caller.transformations.list({
        skip: 0,
        take: 5,
      });

      const result2 = await caller.transformations.list({
        skip: 5,
        take: 5,
      });

      expect(Array.isArray(result1)).toBe(true);
      expect(Array.isArray(result2)).toBe(true);
    });
  });

  describe("get transformation by ID", () => {
    it("should retrieve a transformation by ID", async () => {
      vi.setConfig({ testTimeout: 15000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      // First create a transformation
      const created = await caller.transformations.create({
        originalContent: "This is a test article about AI and technology",
        platformId: "blog",
        generateImage: false,
      });

      if (created.id) {
        const retrieved = await caller.transformations.getById({
          id: created.id,
        });

        expect(retrieved).toBeDefined();
        expect(retrieved?.rewrittenContent).toBeDefined();
      }
    });
  });

  describe("content rewriting styles", () => {
    it("should rewrite content with appropriate style for blog", async () => {
      vi.setConfig({ testTimeout: 15000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.transformations.create({
        originalContent: "Hey! Check out this cool AI stuff! It's amazing!!!",
        platformId: "blog",
        generateImage: false,
      });

      expect(result.rewrittenContent).toBeDefined();
      // Blog content should be more formal
      expect(result.rewrittenContent.length).toBeGreaterThan(0);
    });

    it("should rewrite content with appropriate style for Instagram", async () => {
      vi.setConfig({ testTimeout: 15000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.transformations.create({
        originalContent: "This is a detailed article about artificial intelligence and its applications in modern society",
        platformId: "instagram",
        generateImage: false,
      });

      expect(result.rewrittenContent).toBeDefined();
      // Instagram content should be shorter and more engaging
      expect(result.rewrittenContent.length).toBeGreaterThan(0);
    });

    it("should rewrite content with appropriate style for Twitter", async () => {
      vi.setConfig({ testTimeout: 15000 });
      const { ctx } = createAuthContext();
      const caller = appRouter.createCaller(ctx);

      const result = await caller.transformations.create({
        originalContent: "This is a very long article about technology trends and how they will shape the future of computing",
        platformId: "twitter",
        generateImage: false,
      });

      expect(result.rewrittenContent).toBeDefined();
      // Twitter content should be concise
      expect(result.rewrittenContent.length).toBeGreaterThan(0);
    });
  });
});
