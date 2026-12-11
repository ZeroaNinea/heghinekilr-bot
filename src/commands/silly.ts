import {
  SlashCommandBuilder,
  type ChatInputCommandInteraction,
} from "discord.js";

export default {
  data: new SlashCommandBuilder()
    .setName("silly")
    .setDescription("Check whether Heghinekilr Bot is silly!"),

  async execute(interaction: ChatInputCommandInteraction) {
    await interaction.reply(
      "Ya, I'm exteremely silly...\n\\*drooling\\*\n:p--",
    );
  },
};
