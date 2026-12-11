import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("ping")
    .setDescription("Check whether Heghinekilr Bot is alive!"),

  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply("Pong! Heghinekilr Bot is alive!\n:3");
  },
};
