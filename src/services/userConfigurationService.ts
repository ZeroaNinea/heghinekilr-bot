import UserConfiguration, {
  type UserPermission,
  type IUserConfiguration,
  permissionHierarchy,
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

export function canAssignPermission(
  actorPermissions: UserPermission[],
  targetPermission: UserPermission,
): boolean {
  if (actorPermissions.includes("MANAGE_BOT")) {
    return true;
  }

  if (!actorPermissions.includes("MANAGE_PERMISSIONS")) {
    return false;
  }

  const actorAuthority = Math.max(
    ...actorPermissions.map((permission) => permissionHierarchy[permission]),
  );

  return actorAuthority > permissionHierarchy[targetPermission];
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
  const existingConfiguration = await UserConfiguration.findOne({
    where: { user_id: userId, guild_id: guildId },
  });

  if (existingConfiguration) {
    throw new Error("Bleh... This user configuration already exists! :p");
  }

  return await UserConfiguration.create({
    user_id: userId,
    guild_id: guildId,
    user_permissions: [],
  });
}

export async function grantPermissions(
  userId: string,
  guildId: string,
  permissions: UserPermission[],
  actorId: string,
  ownerId: string,
): Promise<void> {
  if (actorId !== ownerId) {
    const actorConfiguration = await getUserConfiguration(actorId, guildId);

    for (const permission of permissions) {
      if (
        !canAssignPermission(actorConfiguration.user_permissions, permission)
      ) {
        throw new Error(
          `Bleh! You don't have sufficient authority to assign ${permission}! :p`,
        );
      }
    }
  }

  let userConfiguration = await UserConfiguration.findOne({
    where: {
      user_id: userId,
      guild_id: guildId,
    },
  });

  if (!userConfiguration) {
    userConfiguration = await UserConfiguration.create({
      user_id: userId,
      guild_id: guildId,
      user_permissions: [],
    });
  }

  const duplicatePermissions = permissions.filter((permission) =>
    userConfiguration.user_permissions.includes(permission),
  );

  if (duplicatePermissions.length > 0) {
    throw new Error(
      `Bleh! This user already has these permissions: ${duplicatePermissions.join(", ")}`,
    );
  }

  userConfiguration.user_permissions.push(...permissions);

  userConfiguration.changed("user_permissions", true);

  await userConfiguration.save();
}

export async function revokePermission(
  userId: string,
  guildId: string,
  permission: UserPermission,
  actorId: string,
  ownerId: string,
): Promise<void> {
  if (actorId !== ownerId) {
    const actorConfiguration = await getUserConfiguration(actorId, guildId);

    if (!canAssignPermission(actorConfiguration.user_permissions, permission)) {
      throw new Error(
        "Bleh! You don't have sufficient authority to revoke this permission! :p",
      );
    }
  }

  if (permission === "MANAGE_BOT" && userId === actorId) {
    throw new Error(
      "Bleh! You can't remove your own `MANAGE_BOT` permission. No one will be able to control Heghinekilr then. :p",
    );
  }

  const userConfiguration = await getUserConfiguration(userId, guildId);

  userConfiguration.user_permissions =
    userConfiguration.user_permissions.filter((p) => p !== permission);

  userConfiguration.changed("user_permissions", true);
  await userConfiguration.save();
}
