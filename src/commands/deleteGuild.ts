import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

import { removeGuildData } from "@/services/guildConfigurationService.js";
import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("delete-guild")
    .setDescription(
      "Create a new guild configuration to set up Heghinekilr on your Discord server.",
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
      await removeGuildData(
        interaction.guildId,
        interaction.user.id,
        interaction.guild.ownerId,
      );

      await interaction.reply({
        content: "Yay! The guild configuration was successfully deleted! :3",
        ephemeral: true,
      });
    } catch (error) {
      handleCommandError(error, interaction);
    }
  },
};
