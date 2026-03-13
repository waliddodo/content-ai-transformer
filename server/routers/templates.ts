import { z } from "zod";
import { protectedProcedure, router } from "../_core/trpc";
import {
  createTemplate,
  getUserTemplates,
  getTemplateById,
  updateTemplate,
  deleteTemplate,
  toggleTemplateFavorite,
  incrementTemplateUsage,
} from "../db";

export const templatesRouter = router({
  // Get all templates for the current user
  list: protectedProcedure
    .input(
      z.object({
        platformId: z.number().optional(),
        isFavoriteOnly: z.boolean().default(false),
      })
    )
    .query(async ({ ctx, input }) => {
      const templates = await getUserTemplates(ctx.user.id);
      if (!templates) return [];

      let filtered = templates;

      if (input.platformId) {
        filtered = filtered.filter((t) => t.platformId === input.platformId);
      }

      if (input.isFavoriteOnly) {
        filtered = filtered.filter((t) => t.isFavorite === 1);
      }

      return filtered.sort((a, b) => (b.usageCount || 0) - (a.usageCount || 0));
    }),

  // Get a specific template
  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getTemplateById(input.id);
    }),

  // Create a new template
  create: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).max(100),
        description: z.string().optional(),
        platformId: z.number(),
        style: z.string().min(1).max(50),
        tone: z.string().optional(),
        instructions: z.string().optional(),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        const template = await createTemplate({
          userId: ctx.user.id,
          name: input.name,
          description: input.description || null,
          platformId: input.platformId,
          style: input.style,
          tone: input.tone || null,
          instructions: input.instructions || null,
          isFavorite: 0,
          usageCount: 0,
        });

        return {
          success: true,
          template,
        };
      } catch (error) {
        console.error("Failed to create template:", error);
        return {
          success: false,
          error: "فشل في إنشاء القالب",
        };
      }
    }),

  // Update a template
  update: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        name: z.string().optional(),
        description: z.string().optional(),
        style: z.string().optional(),
        tone: z.string().optional(),
        instructions: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      try {
        const updates: Record<string, any> = {};

        if (input.name !== undefined) updates.name = input.name;
        if (input.description !== undefined) updates.description = input.description;
        if (input.style !== undefined) updates.style = input.style;
        if (input.tone !== undefined) updates.tone = input.tone;
        if (input.instructions !== undefined) updates.instructions = input.instructions;

        await updateTemplate(input.id, updates);

        return {
          success: true,
          message: "تم تحديث القالب بنجاح",
        };
      } catch (error) {
        console.error("Failed to update template:", error);
        return {
          success: false,
          error: "فشل في تحديث القالب",
        };
      }
    }),

  // Delete a template
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
        await deleteTemplate(input.id);

        return {
          success: true,
          message: "تم حذف القالب بنجاح",
        };
      } catch (error) {
        console.error("Failed to delete template:", error);
        return {
          success: false,
          error: "فشل في حذف القالب",
        };
      }
    }),

  // Toggle template favorite
  toggleFavorite: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
        const template = await getTemplateById(input.id);
        if (!template) {
          return {
            success: false,
            error: "القالب غير موجود",
          };
        }

        const newFavoriteStatus = template.isFavorite === 1 ? 0 : 1;
        await toggleTemplateFavorite(input.id, newFavoriteStatus);

        return {
          success: true,
          isFavorite: newFavoriteStatus === 1,
        };
      } catch (error) {
        console.error("Failed to toggle favorite:", error);
        return {
          success: false,
          error: "فشل في تحديث المفضلة",
        };
      }
    }),

  // Increment template usage count
  incrementUsage: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ input }) => {
      try {
        await incrementTemplateUsage(input.id);

        return {
          success: true,
        };
      } catch (error) {
        console.error("Failed to increment usage:", error);
        return {
          success: false,
          error: "فشل في تحديث عدد الاستخدامات",
        };
      }
    }),
});
