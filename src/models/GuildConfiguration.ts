import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/config/db.js";

export type GuildIntegration = {
  target_guild_id: string;
  moderation_channel_id?: string | null;
};

export interface IGuildConfiguration {
  id: number;
  guild_id: string;
  guild_integrations: GuildIntegration[];
}

class GuildConfiguration extends Model {
  declare id: number;
  declare guild_id: string;
  declare guild_integrations: GuildIntegration[];
}

GuildConfiguration.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    guild_id: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    guild_integrations: {
      type: DataTypes.JSON,
      allowNull: false,
      defaultValue: [],
    },
  },
  {
    sequelize,
    modelName: "GuildConfiguration",
  },
);

export default GuildConfiguration;
