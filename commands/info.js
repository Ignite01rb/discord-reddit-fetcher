const Discord = require("discord.js");
const config = require("../config");

module.exports.run = async (client, message, args) => {
  const uptimeSeconds = Math.floor(process.uptime());
  const days = Math.floor(uptimeSeconds / 86400);
  const hours = Math.floor((uptimeSeconds % 86400) / 3600);
  const minutes = Math.floor((uptimeSeconds % 3600) / 60);
  const seconds = uptimeSeconds % 60;
  const uptimeFormatted = `${days}d ${hours}h ${minutes}m ${seconds}s`;

  const memoryUsage = (process.memoryUsage().heapUsed / 1024 / 1024).toFixed(2);

  const embed = new Discord.MessageEmbed()
    .setColor(config.colors.secondary)
    .setTitle("📊 Reddit Fetcher Bot - System Info")
    .setThumbnail(client.user.displayAvatarURL())
    .addField("Bot Name", client.user.username, true)
    .addField("Prefix", `\`${config.prefix}\``, true)
    .addField("Uptime", uptimeFormatted, true)
    .addField("Guilds (Servers)", `\`${client.guilds.cache.size}\``, true)
    .addField("Memory Usage", `\`${memoryUsage} MB\``, true)
    .addField("Node.js Version", `\`${process.version}\``, true)
    .addField("Library", "`discord.js v13`", true)
    .setFooter({ text: `Requested by ${message.author.tag}` })
    .setTimestamp();

  message.channel.send({ embeds: [embed] });
};

module.exports.name = "info";
module.exports.description = "Display bot statistics and server information";
module.exports.usage = "?info";
