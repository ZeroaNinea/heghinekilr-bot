import UserConfiguration, {
  type UserPermission,
  type IUserConfiguration,
} from "@/models/UserConfiguration.js";

export function canBrainFindUser(
  userConfiguration: IUserConfiguration | null,
): asserts userConfiguration is IUserConfiguration {
  if (!userConfiguration)
    throw new Error(
      "Bleh... The brain can't find that user. Maybe the user ID or the guild ID is invalid, or maybe the user doesn't exist in Heghinekilr database. The brain doesn't know. It's too silly to know! T-T",
    );
}

export function hasPermission(
  userPermissions: UserPermission[],
  requiredPermission: UserPermission,
): boolean {
  return (
    userPermissions.includes("MANAGE_BOT") ||
    userPermissions.includes(requiredPermission)
  );
}

export async function getUserConfiguration(userId: string, guildId: string) {
  const userConfiguration = await UserConfiguration.findOne({
    where: { user_id: userId, guild_id: guildId },
  });

  canBrainFindUser(userConfiguration);

  return userConfiguration;
}

export async function checkBotInteractionPermission(
  userId: string,
  guildId: string,
  ownerId: string,
  permission: UserPermission,
): Promise<void> {
  if (userId === ownerId) {
    return;
  }

  const userConfiguration = await getUserConfiguration(userId, guildId);

  if (!hasPermission(userConfiguration.user_permissions, permission)) {
    throw new Error(
      `Wut? No, no, no! >:(\nYou can't do that!\nYou need the ${permission} permission to do that, silly!\n:3`,
    );
  }
}

export async function createUserConfiguration(userId: string, guildId: string) {
  const userConfiguration = await getUserConfiguration(userId, guildId);

  if (userConfiguration) {
    throw new Error("Bleh... This user configuration already exists! :p");
  }

  return await UserConfiguration.create({
    user_id: userId,
    guild_id: guildId,
    user_permissions: [],
  });
}
