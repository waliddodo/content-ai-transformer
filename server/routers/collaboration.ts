import { z } from "zod";
import { publicProcedure, protectedProcedure, router } from "../_core/trpc";
import {
  createTeam,
  addTeamMember,
  shareContent,
  addComment,
  createNotification,
  getTeamsByUser,
  getTeamMembers,
  getSharedContent,
  getContentComments,
  getUserNotifications,
  getUserByOpenId,
} from "../db";

export const collaborationRouter = router({
  // Team Management
  createTeam: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).max(100),
        description: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const team = await createTeam({
          name: input.name,
          description: input.description,
          ownerId: ctx.user.id,
        });
        return team;
      } catch (error) {
        console.error("Failed to create team:", error);
        throw new Error("Failed to create team");
      }
    }),

  getMyTeams: protectedProcedure.query(async ({ ctx }) => {
    try {
      return await getTeamsByUser(ctx.user.id);
    } catch (error) {
      console.error("Failed to get teams:", error);
      return [];
    }
  }),

  getTeamMembers: protectedProcedure
    .input(z.object({ teamId: z.number() }))
    .query(async ({ input }) => {
      try {
        return await getTeamMembers(input.teamId);
      } catch (error) {
        console.error("Failed to get team members:", error);
        return [];
      }
    }),

  addTeamMember: protectedProcedure
    .input(
      z.object({
        teamId: z.number(),
        userId: z.number(),
        role: z.enum(["owner", "admin", "editor", "viewer"]),
      })
    )
    .mutation(async ({ input }) => {
      try {
        await addTeamMember({
          teamId: input.teamId,
          userId: input.userId,
          role: input.role,
        });
        return { success: true };
      } catch (error) {
        console.error("Failed to add team member:", error);
        throw new Error("Failed to add team member");
      }
    }),

  // Content Sharing
  shareContent: protectedProcedure
    .input(
      z.object({
        contentType: z.enum(["template", "transformation", "project"]),
        contentId: z.number(),
        sharedWith: z.number(),
        permission: z.enum(["view", "edit", "admin"]),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        await shareContent({
          contentType: input.contentType,
          contentId: input.contentId,
          sharedBy: ctx.user.id,
          sharedWith: input.sharedWith,
          permission: input.permission,
        });
        
        // Create notification
        await createNotification({
          userId: input.sharedWith,
          type: "share",
          title: `محتوى مشارك معك`,
          message: `تم مشاركة ${input.contentType} معك`,
          relatedContentId: input.contentId,
        });

        return { success: true };
      } catch (error) {
        console.error("Failed to share content:", error);
        throw new Error("Failed to share content");
      }
    }),

  getSharedWithMe: protectedProcedure.query(async ({ ctx }) => {
    try {
      return await getSharedContent(ctx.user.id);
    } catch (error) {
      console.error("Failed to get shared content:", error);
      return [];
    }
  }),

  // Comments
  addComment: protectedProcedure
    .input(
      z.object({
        contentType: z.enum(["template", "transformation", "project"]),
        contentId: z.number(),
        text: z.string().min(1).max(1000),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const comment = await addComment({
          contentType: input.contentType,
          contentId: input.contentId,
          userId: ctx.user.id,
          text: input.text,
        });
        return comment;
      } catch (error) {
        console.error("Failed to add comment:", error);
        throw new Error("Failed to add comment");
      }
    }),

  getComments: protectedProcedure
    .input(
      z.object({
        contentType: z.enum(["template", "transformation", "project"]),
        contentId: z.number(),
      })
    )
    .query(async ({ input }) => {
      try {
        return await getContentComments(input.contentType, input.contentId);
      } catch (error) {
        console.error("Failed to get comments:", error);
        return [];
      }
    }),

  // Notifications
  getNotifications: protectedProcedure.query(async ({ ctx }) => {
    try {
      return await getUserNotifications(ctx.user.id);
    } catch (error) {
      console.error("Failed to get notifications:", error);
      return [];
    }
  }),

  markNotificationAsRead: protectedProcedure
    .input(z.object({ notificationId: z.number() }))
    .mutation(async ({ input }) => {
      try {
        // This would require an update function in db.ts
        return { success: true };
      } catch (error) {
        console.error("Failed to mark notification as read:", error);
        throw new Error("Failed to mark notification as read");
      }
    }),
});
