/**
 * Platform configurations for content transformation
 * Each platform has specific character limits and image dimensions
 */

export interface PlatformConfig {
  id: string;
  name: string;
  displayName: string;
  imageWidth: number;
  imageHeight: number;
  characterLimit?: number;
  description: string;
  style: string;
}

export const PLATFORMS: Record<string, PlatformConfig> = {
  blog: {
    id: "blog",
    name: "blog",
    displayName: "مدونة / Blog",
    imageWidth: 1200,
    imageHeight: 630,
    characterLimit: undefined,
    description: "محتوى طويل وتفصيلي",
    style: "formal, detailed, SEO-optimized",
  },
  facebook: {
    id: "facebook",
    name: "facebook",
    displayName: "فيسبوك / Facebook",
    imageWidth: 1200,
    imageHeight: 628,
    characterLimit: 63206,
    description: "محتوى جذاب وتفاعلي",
    style: "engaging, conversational, with emojis and calls-to-action",
  },
  instagram: {
    id: "instagram",
    name: "instagram",
    displayName: "إنستجرام / Instagram",
    imageWidth: 1080,
    imageHeight: 1350,
    characterLimit: 2200,
    description: "نصوص قصيرة وجذابة",
    style: "concise, trendy, hashtag-friendly, visually appealing",
  },
  twitter: {
    id: "twitter",
    name: "twitter",
    displayName: "تويتر / Twitter",
    imageWidth: 1200,
    imageHeight: 675,
    characterLimit: 280,
    description: "نصوص قصيرة جداً",
    style: "concise, punchy, viral-worthy, with relevant hashtags",
  },
  linkedin: {
    id: "linkedin",
    name: "linkedin",
    displayName: "لينكدإن / LinkedIn",
    imageWidth: 1200,
    imageHeight: 627,
    characterLimit: 3000,
    description: "محتوى احترافي وتعليمي",
    style: "professional, insightful, industry-focused, thought leadership",
  },
};

export const PLATFORM_LIST = Object.values(PLATFORMS);

export function getPlatformConfig(platformId: string): PlatformConfig | undefined {
  return PLATFORMS[platformId];
}
