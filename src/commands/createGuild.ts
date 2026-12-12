import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("create-guild")
    .setDescription(
      "Create a new guild configuration to setup the behavior of Heghinekilr on your Discord server.",
    ),

  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply("Pong! Heghinekilr Bot is alive!\n:3");
  },
};
