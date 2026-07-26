const Discord = require("discord.js");
const config = require("../config");

module.exports.run = async (client, message, args) => {
  const embed = new Discord.MessageEmbed()
    .setColor(config.colors.secondary)
    .setTitle("🤖 Reddit Fetcher Bot - Command Menu")
    .setDescription("Fetch high-quality images, memes, and wallpapers directly from Reddit!")
    .addField(
      `🖼️ ${config.prefix}fetch [subreddit] [amount]`,
      "Fetch random images from a specified subreddit or default curated collection. (Max 5 images per command)"
    )
    .addField(
      `🤣 ${config.prefix}meme [amount]`,
      "Fetch fresh memes from top Reddit meme subreddits (`dankmemes`, `memes`, `me_irl`, etc.)"
    )
    .addField(
      `📊 ${config.prefix}info`,
      "Display bot status, latency, uptime, and system statistics."
    )
    .addField(
      `🏓 ${config.prefix}ping`,
      "Check bot WebSocket ping and response latency."
    )
    .addField(
      `❓ ${config.prefix}help`,
      "Display this help and command usage menu."
    )
    .addField(
      "💡 Examples",
      `• \`${config.prefix}fetch\` - Fetch a random image\n• \`${config.prefix}fetch wallpapers 3\` - Fetch 3 wallpaper images\n• \`${config.prefix}meme 2\` - Fetch 2 fresh memes`
    )
    .setFooter({ text: `Requested by ${message.author.tag}`, iconURL: message.author.displayAvatarURL() })
    .setTimestamp();

  message.channel.send({ embeds: [embed] });
};

module.exports.name = "help";
module.exports.description = "Display list of commands and usage instructions";
module.exports.usage = "?help";
