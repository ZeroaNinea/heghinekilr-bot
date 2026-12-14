import {
  SlashCommandBuilder,
  ChannelType,
  type ChatInputCommandInteraction,
} from "discord.js";

import { setModerationChannel } from "@/services/guildConfigurationService.js";

import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("set-moderation-channel")
    .setDescription("Configure a guild's moderation channel.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("set")
        .setDescription("Set the moderation channel.")
        .addStringOption((option) =>
          option
            .setName("guild")
            .setDescription("The ID of the integrated guild.")
            .setRequired(true),
        )
        .addChannelOption((option) =>
          option
            .setName("channel")
            .setDescription("The channel to use for moderation events.")
            .addChannelTypes(
              ChannelType.GuildText,
              ChannelType.GuildAnnouncement,
            )
            .setRequired(true),
        ),
    )
    .addSubcommand((subcommand) =>
      subcommand
        .setName("remove")
        .setDescription("Remove the configured moderation channel.")
        .addStringOption((option) =>
          option
            .setName("guild")
            .setDescription("The ID of the integrated guild.")
            .setRequired(true),
        ),
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    if (!interaction.inGuild() || !interaction.guild) {
      await interaction.reply({
        content: "Bleh! This command can only be used inside a server! :p",
        ephemeral: true,
      });
      return;
    }

    try {
      const targetGuildId = interaction.options.getString("guild", true);
      const subcommand = interaction.options.getSubcommand();

      if (subcommand === "set") {
        const selectedChannel = interaction.options.getChannel("channel", true);

        // Resolve the channel through the current guild.
        const channel = await interaction.guild.channels.fetch(
          selectedChannel.id,
        );

        if (
          !channel ||
          ![ChannelType.GuildText, ChannelType.GuildAnnouncement].includes(
            channel.type,
          )
        ) {
          throw new Error(
            "The selected channel must be a text or announcement channel in the current server!",
          );
        }

        await setModerationChannel(
          interaction.client,
          interaction.guildId,
          targetGuildId,
          channel.id,
          interaction.user.id,
        );

        await interaction.reply({
          content: `Yay! The moderation channel for guild \`${targetGuildId}\` is now ${channel}! :3`,
          ephemeral: true,
        });
      } else if (subcommand === "remove") {
        await setModerationChannel(
          interaction.client,
          interaction.guildId,
          targetGuildId,
          null,
          interaction.user.id,
        );

        await interaction.reply({
          content: `The moderation channel for guild \`${targetGuildId}\` has been removed! :p`,
          ephemeral: true,
        });
      }
    } catch (error) {
      await handleCommandError(error, interaction);
    }
  },
};
