import { DataTypes, Model } from "sequelize";
import { sequelize } from "@/config/db.js";

class BanEventAttachment extends Model {
  declare id: number;
  declare event_id: number;
  declare message_id: string;
  declare attachment_id: string;
  declare filename: string;
  declare url: string;
  declare content_type: string | null;
  declare size: number;
}

BanEventAttachment.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    event_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    message_id: {
      // Discord message ID.
      type: DataTypes.STRING,
      allowNull: false,
    },
    attachment_id: {
      // Discord attachment ID.
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
    },
    filename: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    url: {
      // Attachment URL.
      type: DataTypes.TEXT,
      allowNull: false,
    },
    content_type: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    size: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    sequelize,
    modelName: "BanEventAttachment",
  },
);

export default BanEventAttachment;
