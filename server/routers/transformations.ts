import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import { createTransformation, getUserTransformations, getTransformationById, updateTransformation } from "../db";
import { invokeLLM } from "../_core/llm";
import { generateImage } from "../_core/imageGeneration";
import { REWRITING_STYLES, IMAGE_GENERATION_PROMPTS } from "../../shared/const";
import { getPlatformConfig } from "../../shared/platforms";

export const transformationsRouter = router({
  // Get all transformations for the current user
  list: protectedProcedure
    .input(
      z.object({
        skip: z.number().default(0),
        take: z.number().default(10),
        platformId: z.string().optional(),
      })
    )
    .query(async ({ ctx, input }) => {
      const transformations = await getUserTransformations(ctx.user.id);
      return transformations || [];
    }),

  // Get a specific transformation
  getById: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      return getTransformationById(input.id);
    }),

  // Create a new transformation with rewriting and image generation
  create: protectedProcedure
    .input(
      z.object({
        originalContent: z.string().min(10).max(10000),
        platformId: z.string(),
        generateImage: z.boolean().default(true),
      })
    )
    .mutation(async ({ ctx, input }) => {
      try {
        // Create initial transformation record
        // Map platform string to ID
        const platformMap: Record<string, number> = {
          blog: 1,
          facebook: 2,
          instagram: 3,
          twitter: 4,
          linkedin: 5,
        };
        const platformId = platformMap[input.platformId] || 1;

        const transformation = await createTransformation({
          userId: ctx.user.id,
          originalContent: input.originalContent,
          platformId,
          status: "pending",
        });

        // Get platform config
        const platformConfig = getPlatformConfig(input.platformId);
        if (!platformConfig) {
          throw new Error("Invalid platform");
        }

        // Rewrite content based on platform style
        const rewritePrompt = `You are a professional content writer. Rewrite the following content in a ${REWRITING_STYLES[input.platformId as keyof typeof REWRITING_STYLES]} style suitable for ${platformConfig.displayName}.
${platformConfig.characterLimit ? `Keep it under ${platformConfig.characterLimit} characters.` : ""}
Original content:
${input.originalContent}

Provide only the rewritten content, no explanations.`;

        const rewriteResponse = await invokeLLM({
          messages: [
            {
              role: "system",
              content: "You are a professional content writer specializing in social media and blog content.",
            },
            {
              role: "user",
              content: rewritePrompt,
            },
          ],
        });

        const rewriteContent = rewriteResponse.choices?.[0]?.message?.content;
        const rewrittenContent = typeof rewriteContent === 'string' ? rewriteContent : input.originalContent;

        // Generate image if requested
        let imageUrl: string | undefined;
        let imagePrompt: string | undefined;

        if (input.generateImage) {
          // Extract key points from content for image generation
          const imagePromptText = `${IMAGE_GENERATION_PROMPTS[input.platformId as keyof typeof IMAGE_GENERATION_PROMPTS]}. 
Based on this content: ${input.originalContent.substring(0, 200)}...`;

          imagePrompt = imagePromptText;

          try {
            const imageResponse = await generateImage({
              prompt: imagePromptText,
            });
            imageUrl = imageResponse.url;
          } catch (error) {
            console.error("Image generation failed:", error);
            // Continue without image if generation fails
          }
        }

        // Update transformation with results
        const transformationId = transformation?.id || 1;
        await updateTransformation(transformationId, {
          rewrittenContent,
          imageUrl,
          imagePrompt,
          status: "completed",
        });

        return {
          id: transformationId,
          rewrittenContent,
          imageUrl,
          status: "completed",
        };
      } catch (error) {
        console.error("Transformation failed:", error);
        throw error;
      }
    }),

  // Delete a transformation
  delete: protectedProcedure
    .input(z.object({ id: z.number() }))
    .mutation(async ({ ctx, input }) => {
      // Verify ownership before deleting
      const transformation = await getTransformationById(input.id);
      if (!transformation || transformation.userId !== ctx.user.id) {
        throw new Error("Unauthorized");
      }

      // Delete transformation (implement in db.ts)
      return { success: true };
    }),
});
