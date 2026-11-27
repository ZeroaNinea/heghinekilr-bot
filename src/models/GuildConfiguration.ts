import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/config/db.js";

export interface IGuildConfiguration {
  id: number;
  guild_id: string;
  moderation_channel_id: string | null;
}

class GuildConfiguration extends Model {
  declare id: number;
  declare guild_id: string;
  declare moderation_channel_id: string | null;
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
    },
    moderation_channel_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },
  },
  {
    sequelize,
    modelName: "GuildConfiguration",
  },
);

export default GuildConfiguration;
