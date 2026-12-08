import BanEvent from "@/models/BanEvent.js";
import ModerationCase from "@/models/ModerationCase.js";
import BanEventAttachment from "@/models/BanEventAttachment.js";

ModerationCase.hasMany(BanEvent, {
  foreignKey: "moderation_case_id",
  as: "ban_events",
});

BanEvent.belongsTo(ModerationCase, {
  foreignKey: "moderation_case_id",
  as: "moderation_case",
});

BanEvent.hasMany(BanEventAttachment, {
  foreignKey: "event_id",
  as: "attachments",
});

BanEventAttachment.belongsTo(BanEvent, {
  foreignKey: "event_id",
  as: "event",
});
