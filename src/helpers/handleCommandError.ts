import { type ChatInputCommandInteraction } from "discord.js";

export default async function handleCommandError(
  error: unknown,
  interaction: ChatInputCommandInteraction,
) {
  console.error(error);

  const message =
    error instanceof Error
      ? error.message
      : "Bleh! An unexpected error occurred! T-T";

  if (interaction.replied || interaction.deferred) {
    await interaction.followUp({
      content: message,
      ephemeral: true,
    });
  } else {
    await interaction.reply({
      content: message,
      ephemeral: true,
    });
  }
}
