# 🤖 Reddit Image Fetcher Discord Bot

A modern, fast, and feature-rich Discord bot that fetches high-quality images, wallpapers, and memes directly from any Reddit subreddit. Built with **Node.js** and **Discord.js v13**.

![Node.js](https://img.shields.io/badge/Node.js-v16.x-green.svg)
![Discord.js](https://img.shields.io/badge/Discord.js-v13-blue.svg)
![License](https://img.shields.io/badge/License-MIT-orange.svg)

---

## ✨ Features

- 🖼️ **Subreddit Image Fetcher**: Fetch single or multiple random images from any specified subreddit.
- 🤣 **Dedicated Meme Command**: Instant access to fresh memes from top communities (`dankmemes`, `memes`, `me_irl`, etc.).
- 🎨 **Rich Media Embed Cards**: Styled Discord embeds displaying post titles, upvotes, direct links, and subreddit tags.
- 📊 **Bot Analytics & System Stats**: Check real-time uptime, server counts, memory usage, and WebSocket latency.
- ⚙️ **Centralized Configuration**: Customizable prefix, fallback subreddits, theme colors, and limits in `config.js`.
- 🌐 **Built-In Express Web Server**: Keeps the bot online 24/7 on hosting platforms like Replit or Render.

---

## ⚡ Quick Start

### 1. Prerequisites
- [Node.js](https://nodejs.org/) v16 or higher
- A Discord Bot Token (Get one from the [Discord Developer Portal](https://discord.com/developers/applications))

### 2. Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone <your-repository-url>
   cd reddit-image-fetcher-bot
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Set the `token` variable in your environment or a `.env` file:
   ```env
   token=YOUR_DISCORD_BOT_TOKEN
   PREFIX=?
   PORT=3000
   ```

4. **Start the Bot:**
   ```bash
   npm start
   ```

---

## 📜 Command Reference

Default Prefix: `?`

| Command | Arguments | Description | Example |
| :--- | :--- | :--- | :--- |
| `?fetch` | `[subreddit] [amount]` | Fetch random images from a subreddit or default curated list | `?fetch wallpapers 3` |
| `?meme` | `[amount]` | Fetch fresh memes from top meme subreddits | `?meme 2` |
| `?help` | None | Displays the interactive help menu | `?help` |
| `?ping` | None | Checks bot latency and WebSocket ping | `?ping` |
| `?info` | None | Displays system info, uptime, memory, and server statistics | `?info` |

---

## 🛠️ Configuration (`config.js`)

You can easily adjust default settings in `config.js`:

```javascript
module.exports = {
  prefix: process.env.PREFIX || "?",
  defaultSubreddits: ["wallpapers", "astrophotography", "aesthetic"],
  memeSubreddits: ["dankmemes", "memes", "me_irl"],
  colors: {
    primary: "#FF4500",
    secondary: "#5865F2",
    success: "#57F287",
    error: "#ED4245"
  }
};
```

---

## 🚀 Deployment Guide

### Replit
1. Import your repository into [Replit](https://replit.com).
2. Add your `token` under **Secrets (Environment Variables)**.
3. Click **Run**. Use the web server URL with a ping service (like UptimeRobot) to keep the bot alive.

### VPS / Server (PM2)
```bash
npm install -g pm2
pm2 start index.js --name "reddit-bot"
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for details.
