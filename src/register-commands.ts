import "dotenv/config";
import { REST, Routes } from "discord.js";

import commands from "@/commands/index.js";

const token = process.env["DISCORD_TOKEN"];
const clientId = process.env["DISCORD_CLIENT_ID"];

if (!token || !clientId) {
  throw new Error("DISCORD_TOKEN and DISCORD_CLIENT_ID must be set in .env");
}

const rest = new REST({ version: "10" }).setToken(token);

try {
  console.log("Registering global commands...");

  await rest.put(Routes.applicationCommands(clientId), {
    body: commands.map((command) => command.data.toJSON()),
  });

  console.log("Successfully registered global commands!");
} catch (error) {
  console.error("Failed to register commands:", error);
  process.exitCode = 1;
}
