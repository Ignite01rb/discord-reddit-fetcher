const Discord = require("discord.js");
const RedditImageFetcher = require("reddit-image-fetcher");
const config = require("../config");

module.exports.run = async (client, message, args) => {
  let itemCount = 1;
  let targetSubreddits = config.defaultSubreddits;

  // Parse arguments cleanly
  if (args.length > 0) {
    const firstArg = args[0].replace(/^r\//i, "").replace(/^\/r\//i, "");

    if (!isNaN(firstArg) && parseInt(firstArg) > 0) {
      itemCount = Math.min(parseInt(firstArg), 5);
    } else {
      targetSubreddits = [firstArg];

      if (args[1] && !isNaN(args[1]) && parseInt(args[1]) > 0) {
        itemCount = Math.min(parseInt(args[1]), 5);
      }
    }
  }

  // Show typing indicator
  message.channel.sendTyping();

  try {
    const results = await RedditImageFetcher.fetch({
      type: "custom",
      subreddit: targetSubreddits,
      total: itemCount,
      allowNSFW: false
    });

    if (!results || results.length === 0 || results.error) {
      const failEmbed = new Discord.MessageEmbed()
        .setColor(config.colors.error)
        .setTitle("No Images Found")
        .setDescription(
          `Could not fetch images from \`${targetSubreddits.join(", ")}\`. Make sure the subreddit name is correct and contains image posts.`
        );
      return message.channel.send({ embeds: [failEmbed] });
    }

    // Send rich embeds for each returned image
    for (const post of results) {
      const embed = new Discord.MessageEmbed()
        .setColor(config.colors.primary)
        .setTitle(post.title ? (post.title.length > 256 ? post.title.substring(0, 253) + "..." : post.title) : "Reddit Post")
        .setURL(post.postLink || `https://reddit.com/r/${post.subreddit}`)
        .setImage(post.image)
        .setFooter({
          text: `r/${post.subreddit || targetSubreddits[0]} • Upvotes: ${post.upvotes ?? "N/A"}`
        })
        .setTimestamp();

      await message.channel.send({ embeds: [embed] });
    }
  } catch (error) {
    console.error("[Fetch Command Error]:", error);
    const errorEmbed = new Discord.MessageEmbed()
      .setColor(config.colors.error)
      .setTitle("Fetch Error")
      .setDescription("Failed to fetch posts from Reddit. Please check the subreddit name or try again later.");
    message.channel.send({ embeds: [errorEmbed] });
  }
};

module.exports.name = "fetch";
module.exports.description = "Fetch random high-quality images from Reddit subreddits";
module.exports.usage = "?fetch [subreddit] [amount]";
