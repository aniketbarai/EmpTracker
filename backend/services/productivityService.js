const Productivity = require("../models/Productivity");

/**
 * Formula: Productive Time = Login Duration - Idle Duration - Break Duration
 * All inputs/outputs in seconds unless noted.
 */
const calculateProductivity = async ({ employeeId, date, loginDurationSeconds, idleDurationSeconds, breakDurationSeconds }) => {
  const productiveSeconds = Math.max(
    0,
    loginDurationSeconds - idleDurationSeconds - breakDurationSeconds
  );

  const productivityPercentage = loginDurationSeconds > 0
    ? Number(((productiveSeconds / loginDurationSeconds) * 100).toFixed(2))
    : 0;

  const record = await Productivity.findOneAndUpdate(
    { employee: employeeId, date },
    {
      loginDurationSeconds,
      idleDurationSeconds,
      breakDurationSeconds,
      productiveSeconds,
      productivityPercentage,
    },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  return record;
};

module.exports = { calculateProductivity };
