const mongoose = require("mongoose");
const { ACTIVITY_STATUS } = require("../config/constants");

const activityLogSchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    status: { type: String, enum: Object.values(ACTIVITY_STATUS), required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date },
    durationSeconds: { type: Number, default: 0 },
    source: { type: String, enum: ["keyboard", "mouse", "system", "manual"], default: "system" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("ActivityLog", activityLogSchema);
