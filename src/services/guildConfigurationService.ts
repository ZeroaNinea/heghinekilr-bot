import type { Client } from "discord.js";
import GuildConfiguration, {
  type IGuildConfiguration,
  type GuildIntegration,
} from "@/models/GuildConfiguration.js";
import { checkBotInteractionPermission } from "@/services/userConfigurationService.js";

import { type UserPermission } from "@/models/UserConfiguration.js";

export function doesGuildHaveId(guildId: string): void {
  if (!guildId) throw new Error("Bleh... The guild should have an ID! :p");
}

export function canBrainFindGuild(
  guildConfiguration: IGuildConfiguration | null,
): asserts guildConfiguration is IGuildConfiguration {
  if (!guildConfiguration)
    throw new Error(
      "Bleh... The brain can't find that guild, but it tried so hard! T-T",
    );
}

export function canBrainFindGuildIntegration(
  guildIntegration: GuildIntegration | undefined,
): asserts guildIntegration is GuildIntegration {
  if (!guildIntegration) {
    throw new Error(
      "Bleh... The brain can't find that guild integration, but it tried so hard! T-T",
    );
  }
}

// export async function checkBothOfGuildsPermissions(
//   client: Client,
//   guildId: string,
//   targetGuildId: string,
//   userId: string,
// ) {
//   const [sourceGuild, targetGuild] = await Promise.all([
//     client.guilds.fetch(guildId),
//     client.guilds.fetch(targetGuildId),
//   ]);

//   const [sourceOwner, targetOwner] = await Promise.all([
//     sourceGuild.fetchOwner(),
//     targetGuild.fetchOwner(),
//   ]);

//   await checkBotInteractionPermission(
//     userId,
//     guildId,
//     sourceOwner.id,
//     "MANAGE_INTEGRATIONS",
//   );

//   await checkBotInteractionPermission(
//     userId,
//     targetGuildId,
//     targetOwner.id,
//     "MANAGE_INTEGRATIONS",
//   );
// }

export async function checkBothOfGuildsPermissions(
  client: Client,
  guildId: string,
  targetGuildId: string,
  userId: string,
  permission: UserPermission,
) {
  const [sourceGuild, targetGuild] = await Promise.all([
    client.guilds.fetch(guildId),
    client.guilds.fetch(targetGuildId),
  ]);

  const [sourceOwner, targetOwner] = await Promise.all([
    sourceGuild.fetchOwner(),
    targetGuild.fetchOwner(),
  ]);

  await checkBotInteractionPermission(
    userId,
    guildId,
    sourceOwner.id,
    permission,
  );

  await checkBotInteractionPermission(
    userId,
    targetGuildId,
    targetOwner.id,
    permission,
  );
}

export async function createGuild(
  guildId: string,
  userId: string,
  ownerId: string,
) {
  doesGuildHaveId(guildId);

  if (userId !== ownerId) {
    throw new Error(
      "Wut? Nah! Only the official owner can create a new guild configuration! \>:|",
    );
  }

  const guildConfiguration = await GuildConfiguration.findOne({
    where: { guild_id: guildId },
  });

  if (guildConfiguration) {
    throw new Error("Nope, that guild configuration already exists... :p--");
  }

  return await GuildConfiguration.create({
    guild_id: guildId,
  });
}

export async function removeGuildData(
  guildId: string,
  userId: string,
  ownerId: string,
) {
  doesGuildHaveId(guildId);

  if (userId !== ownerId) {
    throw new Error(
      "Wut? Nah! Only the official owner can delete the guild configuration! \>:|",
    );
  }

  return await GuildConfiguration.destroy({
    where: { guild_id: guildId },
  });
}

export async function getByGuildId(guildId: string) {
  doesGuildHaveId(guildId);

  const guildConfiguration = await GuildConfiguration.findOne({
    where: { guild_id: guildId },
  });

  canBrainFindGuild(guildConfiguration);

  return guildConfiguration;
}

export function getGuildIntegration(
  guildConfiguration: IGuildConfiguration,
  targetGuildId: string,
) {
  const guildIntegration = guildConfiguration.guild_integrations.find(
    (integration) => integration.target_guild_id === targetGuildId,
  );

  canBrainFindGuildIntegration(guildIntegration);

  return guildIntegration;
}

// export async function setModerationChannel(
//   guildId: string,
//   targetGuildId: string,
//   channelId: string,
//   userId: string,
//   ownerId: string,
// ) {
//   await checkBotInteractionPermission(
//     userId,
//     guildId,
//     ownerId,
//     "MANAGE_MODERATION_CHANNELS",
//   );

//   const guildConfiguration = await getByGuildId(guildId);
//   const guildIntegration = getGuildIntegration(
//     guildConfiguration,
//     targetGuildId,
//   );

//   guildIntegration.moderation_channel_id = channelId;

//   guildConfiguration.changed("guild_integrations", true);

//   await guildConfiguration.save();
// }

export async function setModerationChannel(
  client: Client,
  guildId: string,
  targetGuildId: string,
  channelId: string | null,
  userId: string,
) {
  await checkBothOfGuildsPermissions(
    client,
    guildId,
    targetGuildId,
    userId,
    "MANAGE_MODERATION_CHANNELS",
  );

  const guildConfiguration = await getByGuildId(guildId);

  const guildIntegration = getGuildIntegration(
    guildConfiguration,
    targetGuildId,
  );

  guildIntegration.moderation_channel_id = channelId;

  guildConfiguration.changed("guild_integrations", true);

  await guildConfiguration.save();

  return guildConfiguration;
}

export async function setUfiqlHeghinekilrChannel(
  guildId: string,
  channelId: string | null,
  userId: string,
  ownerId: string,
) {
  await checkBotInteractionPermission(
    userId,
    guildId,
    ownerId,
    "MANAGE_HEGHINEKILR_CHANNEL",
  );

  const guildConfiguration = await getByGuildId(guildId);

  guildConfiguration.heghinekilr_channel_id = channelId;

  await guildConfiguration.save();
}

export async function addGuildIntegration(
  client: Client,
  guildId: string,
  targetGuildId: string,
  userId: string,
) {
  if (guildId === targetGuildId) {
    throw new Error(
      "Wut? Nah!\n\>:|\nA guild can't integrate with itself!\nBleh!\n:p",
    );
  }

  await checkBothOfGuildsPermissions(
    client,
    guildId,
    targetGuildId,
    userId,
    "MANAGE_INTEGRATIONS",
  );

  const guildConfiguration = await getByGuildId(guildId);

  const existingIntegration = guildConfiguration.guild_integrations.find(
    (integration) => integration.target_guild_id === targetGuildId,
  );

  if (existingIntegration) {
    throw new Error("Bleh... This guild integration already exists! :p");
  }

  guildConfiguration.guild_integrations.push({
    target_guild_id: targetGuildId,
    moderation_channel_id: null,
  });

  guildConfiguration.changed("guild_integrations", true);

  await guildConfiguration.save();

  return guildConfiguration;
}

export async function removeGuildIntegration(
  client: Client,
  guildId: string,
  targetGuildId: string,
  userId: string,
) {
  await checkBothOfGuildsPermissions(
    client,
    guildId,
    targetGuildId,
    userId,
    "MANAGE_INTEGRATIONS",
  );

  const guildConfiguration = await getByGuildId(guildId);

  guildConfiguration.guild_integrations =
    guildConfiguration.guild_integrations.filter(
      (integration) => integration.target_guild_id !== targetGuildId,
    );

  guildConfiguration.changed("guild_integrations", true);

  await guildConfiguration.save();
  return guildConfiguration;
}
