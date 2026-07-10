const mongoose = require("mongoose");

const reportSchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["attendance", "idle", "productivity", "department", "employee"], required: true },
    generatedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    filters: { type: mongoose.Schema.Types.Mixed },
    format: { type: String, enum: ["pdf", "excel", "csv"], required: true },
    filePath: { type: String },
    rangeStart: { type: Date },
    rangeEnd: { type: Date },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Report", reportSchema);
