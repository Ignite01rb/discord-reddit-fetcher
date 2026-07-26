/**
 * Centralized Application Configuration
 */

module.exports = {
  // Default bot command prefix
  prefix: process.env.PREFIX || "?",

  // Default fallback subreddits for fetch command when no subreddit is specified
  defaultSubreddits: [
    "wallpapers",
    "astrophotography",
    "aesthetic",
    "Photography",
    "filmphotography",
    "CoolPics"
  ],

  // Default meme subreddits for meme command
  memeSubreddits: [
    "dankmemes",
    "memes",
    "me_irl",
    "wholesomememes",
    "funny"
  ],

  // Theme colors for Discord MessageEmbeds
  colors: {
    primary: "#FF4500", // Reddit Orange
    secondary: "#5865F2", // Discord Blurple
    success: "#57F287", // Green
    error: "#ED4245", // Red
    warning: "#FEE75C" // Yellow
  },

  // Web server port
  port: process.env.PORT || 3000
};
