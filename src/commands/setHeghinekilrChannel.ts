import {
  SlashCommandBuilder,
  ChannelType,
  type ChatInputCommandInteraction,
} from "discord.js";

import { setUfiqlHeghinekilrChannel } from "@/services/guildConfigurationService.js";

import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("set-heghinekilr-channel")
    .setDescription("Configure the Heghinekilr channel.")
    .addSubcommand((subcommand) =>
      subcommand
        .setName("set")
        .setDescription("Set the Heghinekilr channel.")
        .addChannelOption((option) =>
          option
            .setName("channel")
            .setDescription("The channel Heghinekilr should use.")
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
        .setDescription("Remove the configured Heghinekilr channel."),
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
      const subcommand = interaction.options.getSubcommand();

      if (subcommand === "set") {
        const channel = interaction.options.getChannel("channel", true);

        await setUfiqlHeghinekilrChannel(
          interaction.guildId,
          channel.id,
          interaction.user.id,
          interaction.guild.ownerId,
        );

        await interaction.reply({
          content: `Yay! The Heghinekilr channel is now ${channel}! :3`,
          ephemeral: true,
        });
      } else if (subcommand === "remove") {
        await setUfiqlHeghinekilrChannel(
          interaction.guildId,
          null,
          interaction.user.id,
          interaction.guild.ownerId,
        );

        await interaction.reply({
          content: "The Heghinekilr channel has been removed! :p",
          ephemeral: true,
        });
      }
    } catch (error) {
      await handleCommandError(error, interaction);
    }
  },
};
