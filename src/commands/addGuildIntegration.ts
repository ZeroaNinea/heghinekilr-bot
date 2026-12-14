import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

import { addGuildIntegration } from "@/services/guildConfigurationService.js";

import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("add-guild-integration")
    .setDescription("Integrate another server with your current one.")
    .addStringOption((option) =>
      option
        .setName("guild")
        .setDescription("The ID of the guild to integrate with.")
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

      await addGuildIntegration(
        interaction.guildId,
        targetGuildId,
        interaction.user.id,
        interaction.guild.ownerId,
      );

      await interaction.reply({
        content: "Yay! A guild integration was successfully added! :3",
        ephemeral: true,
      });
    } catch (error) {
      await handleCommandError(error, interaction);
    }
  },
};
