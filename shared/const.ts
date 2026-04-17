export const COOKIE_NAME = "app_session_id";
export const ONE_YEAR_MS = 1000 * 60 * 60 * 24 * 365;
export const AXIOS_TIMEOUT_MS = 30_000;
export const UNAUTHED_ERR_MSG = 'Please login (10001)';
export const NOT_ADMIN_ERR_MSG = 'You do not have required permission (10002)';

export const APP_NAME = "Content AI Transformer";
export const APP_DESCRIPTION = "Transform your content for any platform with AI-powered rewriting and image generation";

export const MAX_CONTENT_LENGTH = 10000; // Maximum characters for input content
export const MAX_IMAGE_GENERATION_WAIT = 60000; // 60 seconds timeout for image generation

export const REWRITING_STYLES = {
  blog: "formal, detailed, SEO-optimized with proper headings and structure",
  facebook: "engaging, conversational, with emojis and calls-to-action to encourage shares and comments",
  instagram: "concise, trendy, hashtag-friendly, visually appealing with line breaks for readability",
  twitter: "concise, punchy, viral-worthy, with relevant hashtags and maximum impact in 280 characters",
  linkedin: "professional, insightful, industry-focused, demonstrating thought leadership and expertise",
  youtube: "engaging, descriptive, keyword-rich, optimized for video discovery with calls-to-action for subscriptions",
  reddit: "conversational, authentic, community-focused, with appropriate tone for the subreddit and encouraging discussion",
  quora: "informative, authoritative, well-structured with clear explanations, examples, and credibility markers",
};

export const IMAGE_GENERATION_PROMPTS = {
  blog: "Create a professional visual composition representing the article topic. Use abstract shapes, gradients, and visual metaphors. No text, no written words, no typography. Clean, modern aesthetic.",
  facebook: "Design an engaging visual composition with vibrant colors and eye-catching elements. Use abstract patterns, shapes, or illustrations. No text, no written words. Social media ready.",
  instagram: "Create a visually stunning, modern composition with vibrant colors and contemporary design elements. Use abstract art, gradients, or geometric patterns. No text, no written words.",
  twitter: "Design a striking visual composition with bold colors and clean design. Use abstract elements or minimalist illustrations. No text, no written words. High contrast and visually impactful.",
  linkedin: "Create a professional visual composition with sophisticated colors and design elements. Use abstract shapes or professional illustrations. No text, no written words. Corporate aesthetic.",
  youtube: "Design an eye-catching visual composition with bold, vibrant colors and dynamic elements. Use abstract art or visual metaphors. No text, no written words. Attention-grabbing design.",
  reddit: "Create a compelling visual composition with interesting colors and design elements. Use abstract patterns, illustrations, or visual storytelling. No text, no written words.",
  quora: "Design a professional visual composition with authoritative design elements. Use abstract shapes, gradients, or professional illustrations. No text, no written words. Trustworthy aesthetic.",
};
