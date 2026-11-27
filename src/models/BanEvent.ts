import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/config/db.js";
import ModerationCase from "@/models/ModerationCase.js";

export interface IBanEvent {
  id: number;
  moderation_case_id: number;
  guild_id: string;
  author_id: string;
  user_id: string;
  moderator_id: string | null;
  reason: string | null;
  source: string;
  created_at: Date;
}

class BanEvent extends Model {
  declare id: number;
  declare moderation_case_id: number;
  declare guild_id: string;
  declare author_id: string;
  declare user_id: string;
  declare moderator_id: string | null;
  declare reason: string | null;
  declare source: string;
  declare created_at: Date;
}

BanEvent.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    moderation_case_id: {
      type: DataTypes.NUMBER,
      allowNull: false,
    },
    guild_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    author_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    moderator_id: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    reason: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    source: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    created_at: {
      type: DataTypes.DATE,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "BanEvent",
    timestamps: false,
  },
);

BanEvent.belongsTo(ModerationCase, {
  foreignKey: "moderation_case_id",
  as: "moderation_case",
});

export default BanEvent;
