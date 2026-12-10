import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/config/db.js";

export type UserPermission =
  | "MANAGE_BOT"
  | "MANAGE_PERMISSIONS"
  | "MANAGE_INTEGRATIONS"
  | "MANAGE_HEGHINEKILR_CHANNEL"
  | "MANAGE_MODERATION_CHANNELS"
  | "VIEW_CONFIGURATION";

export const permissionHierarchy: Record<UserPermission, number> = {
  MANAGE_BOT: 100,
  MANAGE_PERMISSIONS: 80,
  MANAGE_INTEGRATIONS: 60,
  MANAGE_HEGHINEKILR_CHANNEL: 50,
  MANAGE_MODERATION_CHANNELS: 40,
  VIEW_CONFIGURATION: 10,
};

export interface IUserConfiguration {
  id: number;
  guild_id: string;
  user_id: string;
  user_permissions: UserPermission[];
}

class UserConfiguration extends Model {
  declare id: number;
  declare guild_id: string;
  declare user_id: string;
  declare user_permissions: UserPermission[];
}

UserConfiguration.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    guild_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_permissions: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
  },
  {
    sequelize,
    modelName: "UserConfiguration",
    indexes: [
      {
        unique: true,
        fields: ["guild_id", "user_id"],
      },
    ],
  },
);

export default UserConfiguration;
