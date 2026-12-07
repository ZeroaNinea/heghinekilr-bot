import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/config/db.js";
import BanEvent from "@/models/BanEvent.js";

export interface IModerationCase {
  id: number;
  user_id: string;
  created_at: Date;
  updated_at: Date;
}

class ModerationCase extends Model {
  declare id: number;
  declare user_id: string;
  declare created_at: Date;
  declare updated_at: Date;
}

ModerationCase.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    user_id: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "ModerationCase",
    timestamps: true,
    createdAt: "created_at",
    updatedAt: "updated_at",
  },
);

ModerationCase.hasMany(BanEvent, {
  foreignKey: "moderation_case_id",
  as: "ban_events",
});

export default ModerationCase;
