import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

import { createGuild } from "@/services/guildConfigurationService.js";
import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("create-guild")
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
      await createGuild(
        interaction.guildId,
        interaction.user.id,
        interaction.guild.ownerId,
      );

      await interaction.reply({
        content: "Yay! The guild configuration was successfully created! :3",
        ephemeral: true,
      });
    } catch (error) {
      await handleCommandError(error, interaction);
    }
  },
};
