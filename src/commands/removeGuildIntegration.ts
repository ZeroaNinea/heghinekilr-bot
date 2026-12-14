import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

import { removeGuildIntegration } from "@/services/guildConfigurationService.js";

import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("remove-guild-integration")
    .setDescription(
      "Remove the integration of the current server with another server.",
    )
    .addStringOption((option) =>
      option
        .setName("guild")
        .setDescription("The ID of the guild to disconnect from.")
        .setRequired(true),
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

      await removeGuildIntegration(
        interaction.guildId,
        targetGuildId,
        interaction.user.id,
        interaction.guild.ownerId,
      );

      await interaction.reply({
        content: "Blep, the guild was disconnected... :p",
        ephemeral: true,
      });
    } catch (error) {
      await handleCommandError(error, interaction);
    }
  },
};
