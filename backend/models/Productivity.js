const mongoose = require("mongoose");

const productivitySchema = new mongoose.Schema(
  {
    employee: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    date: { type: Date, required: true, index: true },
    loginDurationSeconds: { type: Number, default: 0 },
    idleDurationSeconds: { type: Number, default: 0 },
    breakDurationSeconds: { type: Number, default: 0 },
    productiveSeconds: { type: Number, default: 0 },
    productivityPercentage: { type: Number, default: 0 },
  },
  { timestamps: true }
);

productivitySchema.index({ employee: 1, date: 1 }, { unique: true });

module.exports = mongoose.model("Productivity", productivitySchema);
