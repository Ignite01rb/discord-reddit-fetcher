const Discord = require("discord.js");
const config = require("../config");

module.exports.run = async (client, message, args) => {
  const msg = await message.channel.send("🏓 Pinging...");
  const latency = msg.createdTimestamp - message.createdTimestamp;
  const wsPing = Math.round(client.ws.ping);

  const embed = new Discord.MessageEmbed()
    .setColor(config.colors.success)
    .setTitle("🏓 Pong!")
    .addField("Message Latency", `\`${latency}ms\``, true)
    .addField("API / WebSocket Ping", `\`${wsPing}ms\``, true)
    .setTimestamp();

  msg.edit({ content: null, embeds: [embed] });
};

module.exports.name = "ping";
module.exports.description = "Check bot WebSocket and API response latency";
module.exports.usage = "?ping";
