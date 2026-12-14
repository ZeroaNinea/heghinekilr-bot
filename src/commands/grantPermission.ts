import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

import { removeGuildData } from "@/services/guildConfigurationService.js";
import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("grant-permission")
    .setDescription(
      "Heg... This commands gives a permission to users. Neow they have much more influence! Heghegheg... :3",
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
        content: "Yay! The permission was successfully granted! :3",
        ephemeral: true,
      });
    } catch (error) {
      await handleCommandError(error, interaction);
    }
  },
};
