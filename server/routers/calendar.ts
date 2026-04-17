import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import { scheduleContent, getUserScheduledContent, getScheduledContentById, updateScheduledContent, deleteScheduledContent } from "../db";
import { TRPCError } from "@trpc/server";

export const calendarRouter = router({
  // Schedule content for later
  schedule: protectedProcedure
    .input(
      z.object({
        transformationId: z.number(),
        platformId: z.number(),
        scheduledFor: z.date(),
        notes: z.string().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        await scheduleContent({
          userId: ctx.user.id,
          transformationId: input.transformationId,
          platformId: input.platformId,
          scheduledFor: input.scheduledFor,
          notes: input.notes || null,
          status: "scheduled",
        });
        return { success: true };
      } catch (error) {
        console.error("Schedule error:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR", message: "Failed to schedule content" });
      }
    }),

  // Get all scheduled content for user
  list: protectedProcedure.query(async ({ ctx }) => {
    try {
      const scheduled = await getUserScheduledContent(ctx.user.id);
      return scheduled;
    } catch (error) {
      console.error("List scheduled error:", error);
      return [];
    }
  }),

  // Get single scheduled content
  get: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input, ctx }) => {
      try {
        const scheduled = await getScheduledContentById(input.id);
        if (!scheduled || scheduled.userId !== ctx.user.id) {
          throw new TRPCError({ code: "NOT_FOUND" });
        }
        return scheduled;
      } catch (error) {
        console.error("Get scheduled error:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      }
    }),

  // Update scheduled content
  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        scheduledFor: z.date().optional(),
        notes: z.string().optional(),
        status: z.enum(["scheduled", "published", "failed"]).optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      try {
        const scheduled = await getScheduledContentById(input.id);
        if (!scheduled || scheduled.userId !== ctx.user.id) {
          throw new TRPCError({ code: "NOT_FOUND" });
        }

        const updates: Record<string, any> = {};
        if (input.scheduledFor) updates.scheduledFor = input.scheduledFor;
        if (input.notes !== undefined) updates.notes = input.notes;
        if (input.status) updates.status = input.status;

        await updateScheduledContent(input.id, updates);
        return { success: true };
      } catch (error) {
        console.error("Update scheduled error:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      }
    }),

  // Delete scheduled content
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input, ctx }) => {
      try {
        const scheduled = await getScheduledContentById(input.id);
        if (!scheduled || scheduled.userId !== ctx.user.id) {
          throw new TRPCError({ code: "NOT_FOUND" });
        }

        await deleteScheduledContent(input.id);
        return { success: true };
      } catch (error) {
        console.error("Delete scheduled error:", error);
        throw new TRPCError({ code: "INTERNAL_SERVER_ERROR" });
      }
    }),
});
