import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

import { type UserPermission } from "@/models/UserConfiguration.js";

import { revokePermission } from "@/services/userConfigurationService.js";
import handleCommandError from "@/helpers/handleCommandError.js";

export default {
  data: new SlashCommandBuilder()
    .setName("revoke-permission")
    .setDescription("Revoke a permission from a user.")
    .addUserOption((option) =>
      option
        .setName("user")
        .setDescription("The user depriving from the permission.")
        .setRequired(true),
    )
    .addStringOption((option) =>
      option
        .setName("permission")
        .setDescription("The permission to revoke.")
        .setRequired(true)
        .addChoices(
          { name: "Manage bot", value: "MANAGE_BOT" },
          { name: "Manage permissions", value: "MANAGE_PERMISSIONS" },
          { name: "Manage integrations", value: "MANAGE_INTEGRATIONS" },
          {
            name: "Manage Heghinekilr channel",
            value: "MANAGE_HEGHINEKILR_CHANNEL",
          },
          {
            name: "Manage moderation channels",
            value: "MANAGE_MODERATION_CHANNELS",
          },
          { name: "View configuration", value: "VIEW_CONFIGURATION" },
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
      const user = interaction.options.getUser("user", true);
      const permission = interaction.options.getString("permission", true);

      await revokePermission(
        user.id,
        interaction.guildId,
        permission as UserPermission,
        interaction.user.id,
        interaction.guild.ownerId,
      );

      await interaction.reply({
        content: `Yay! Successfully revoked \`${permission}\` from ${user}! :3`,
        ephemeral: true,
      });
    } catch (error) {
      await handleCommandError(error, interaction);
    }
  },
};
