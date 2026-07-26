const Discord = require("discord.js");
const RedditImageFetcher = require("reddit-image-fetcher");
const config = require("../config");

module.exports.run = async (client, message, args) => {
  let count = 1;
  if (args[0] && !isNaN(args[0]) && parseInt(args[0]) > 0) {
    count = Math.min(parseInt(args[0]), 5);
  }

  message.channel.sendTyping();

  try {
    const results = await RedditImageFetcher.fetch({
      type: "custom",
      subreddit: config.memeSubreddits,
      total: count,
      allowNSFW: false
    });

    if (!results || results.length === 0) {
      const emptyEmbed = new Discord.MessageEmbed()
        .setColor(config.colors.warning)
        .setTitle("No Memes Available")
        .setDescription("Unable to fetch fresh memes right now. Try again in a moment!");
      return message.channel.send({ embeds: [emptyEmbed] });
    }

    for (const post of results) {
      const embed = new Discord.MessageEmbed()
        .setColor(config.colors.primary)
        .setTitle(post.title ? (post.title.length > 256 ? post.title.substring(0, 253) + "..." : post.title) : "Fresh Meme")
        .setURL(post.postLink || `https://reddit.com/r/${post.subreddit}`)
        .setImage(post.image)
        .setFooter({
          text: `r/${post.subreddit} • Upvotes: ${post.upvotes ?? "N/A"}`
        })
        .setTimestamp();

      await message.channel.send({ embeds: [embed] });
    }
  } catch (error) {
    console.error("[Meme Command Error]:", error);
    const errorEmbed = new Discord.MessageEmbed()
      .setColor(config.colors.error)
      .setTitle("Error Fetching Meme")
      .setDescription("An error occurred while getting memes from Reddit.");
    message.channel.send({ embeds: [errorEmbed] });
  }
};

module.exports.name = "meme";
module.exports.description = "Fetch fresh memes from top Reddit meme subreddits";
module.exports.usage = "?meme [amount]";
