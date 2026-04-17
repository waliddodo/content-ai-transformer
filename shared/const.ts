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
  blog: "Create a professional, informative blog header image that represents the article topic",
  facebook: "Design an engaging social media image that captures attention and encourages sharing",
  instagram: "Create a visually stunning, Instagram-ready image with vibrant colors and modern design",
  twitter: "Design a striking Twitter card image that stands out in feeds",
  linkedin: "Create a professional LinkedIn article image that conveys expertise and authority",
  youtube: "Design an eye-catching YouTube thumbnail that stands out in search results and recommendations",
  reddit: "Create a compelling Reddit post image that captures attention in feeds and encourages engagement",
  quora: "Design a professional Quora answer image that conveys authority and expertise on the topic",
};
