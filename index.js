const express = require("express");
const fs = require("fs");
const path = require("path");
const Discord = require("discord.js");
const config = require("./config");

// Initialize Express Web Server for uptime keeping
const app = express();
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reddit Fetcher Bot - Status</title>
      <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #0f172a; color: #f8fafc; display: flex; justify-content: center; align-items: center; height: 100vh; margin: 0; }
        .card { background-color: #1e293b; padding: 2.5rem; border-radius: 1rem; box-shadow: 0 10px 25px rgba(0,0,0,0.5); text-align: center; max-width: 400px; border: 1px solid #334155; }
        .status-dot { display: inline-block; width: 12px; height: 12px; background-color: #22c55e; border-radius: 50%; margin-right: 8px; box-shadow: 0 0 10px #22c55e; }
        h1 { margin-top: 0; color: #f97316; font-size: 1.75rem; }
        p { color: #94a3b8; font-size: 0.95rem; }
        .badge { background: #334155; padding: 0.4rem 0.8rem; border-radius: 9999px; font-size: 0.85rem; color: #cbd5e1; display: inline-block; margin-top: 1rem; }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Reddit Fetcher Bot</h1>
        <p><span class="status-dot"></span>Bot Service is Online and Operational</p>
        <div class="badge">Prefix: <code>${config.prefix}</code></div>
      </div>
    </body>
    </html>
  `);
});

app.listen(config.port, () => {
  console.log(`[HTTP Server] Running on port ${config.port}`);
});

// Initialize Discord Client
const client = new Discord.Client({
  intents: [Discord.Intents.FLAGS.GUILDS, Discord.Intents.FLAGS.GUILD_MESSAGES]
});

client.commands = new Discord.Collection();

// Load Commands dynamically
const commandsPath = path.join(__dirname, "commands");
if (fs.existsSync(commandsPath)) {
  const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith(".js"));
  
  for (const file of commandFiles) {
    const command = require(path.join(commandsPath, file));
    const commandName = command.name || file.split(".")[0];
    client.commands.set(commandName, command);
    console.log(`[Command Loader] Loaded command: ${commandName}`);
  }
}

// Client Ready Event
client.once("ready", () => {
  console.log(`[Discord Bot] Logged in as ${client.user.tag}!`);
  client.user.setActivity(`${config.prefix}help | Fetching Reddit`, { type: "WATCHING" });
});

// Command Execution Listener
client.on("messageCreate", async (message) => {
  if (message.author.bot || !message.content.startsWith(config.prefix)) return;

  const args = message.content.slice(config.prefix.length).trim().split(/ +/g);
  const commandName = args.shift()?.toLowerCase();

  if (!commandName) return;

  const command = client.commands.get(commandName);
  if (!command) {
    const embed = new Discord.MessageEmbed()
      .setColor(config.colors.error)
      .setTitle("Unknown Command")
      .setDescription(`Command \`${config.prefix}${commandName}\` not recognized. Type \`${config.prefix}help\` to view all available commands.`);
    return message.channel.send({ embeds: [embed] });
  }

  try {
    await command.run(client, message, args);
  } catch (error) {
    console.error(`[Command Error] Error executing ${commandName}:`, error);
    const errorEmbed = new Discord.MessageEmbed()
      .setColor(config.colors.error)
      .setTitle("Execution Error")
      .setDescription("An error occurred while executing this command. Please try again later.");
    message.channel.send({ embeds: [errorEmbed] });
  }
});

// Handle unhandled process errors gracefully
process.on("unhandledRejection", (error) => {
  console.error("[Unhandled Rejection]:", error);
});

// Login to Discord using environment token
const token = process.env.token || process.env.DISCORD_TOKEN;
if (!token) {
  console.warn("[Warning] No Discord token provided in process.env.token or process.env.DISCORD_TOKEN");
} else {
  client.login(token);
}
