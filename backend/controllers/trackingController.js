const Attendance = require("../models/Attendance");
const ActivityLog = require("../models/ActivityLog");
const IdleSession = require("../models/IdleSession");
const { calculateProductivity } = require("../services/productivityService");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const startOfDay = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

// @desc Clock in - creates/updates today's attendance + activity log
// @route POST /api/tracking/clock-in
const clockIn = asyncHandler(async (req, res) => {
  const employeeId = req.user._id;
  const today = startOfDay();

  let attendance = await Attendance.findOne({ employee: employeeId, date: today });
  if (attendance?.loginTime) throw new ApiError(400, "Already clocked in today");

  attendance = await Attendance.findOneAndUpdate(
    { employee: employeeId, date: today },
    { loginTime: new Date() },
    { upsert: true, new: true, setDefaultsOnInsert: true }
  );

  await ActivityLog.create({ employee: employeeId, status: "online", startTime: new Date() });

  res.status(201).json({ success: true, attendance });
});

// @desc Clock out - closes attendance, calculates working hours + productivity
// @route POST /api/tracking/clock-out
const clockOut = asyncHandler(async (req, res) => {
  const employeeId = req.user._id;
  const today = startOfDay();

  const attendance = await Attendance.findOne({ employee: employeeId, date: today });
  if (!attendance || !attendance.loginTime) throw new ApiError(400, "You have not clocked in today");
  if (attendance.logoutTime) throw new ApiError(400, "Already clocked out today");

  const logoutTime = new Date();
  attendance.logoutTime = logoutTime;
  const loginDurationSeconds = (logoutTime - attendance.loginTime) / 1000;
  attendance.workingHours = Number((loginDurationSeconds / 3600).toFixed(2));
  await attendance.save();

  await ActivityLog.updateMany(
    { employee: employeeId, endTime: null },
    { endTime: logoutTime }
  );

  const idleAgg = await IdleSession.aggregate([
    { $match: { employee: employeeId, date: today } },
    { $group: { _id: null, total: { $sum: "$durationSeconds" } } },
  ]);
  const idleDurationSeconds = idleAgg[0]?.total || 0;

  // Break time tracked via ActivityLog entries with status "on_break"
  const breakAgg = await ActivityLog.aggregate([
    { $match: { employee: employeeId, status: "on_break", startTime: { $gte: today } } },
    { $group: { _id: null, total: { $sum: "$durationSeconds" } } },
  ]);
  const breakDurationSeconds = breakAgg[0]?.total || 0;

  const productivity = await calculateProductivity({
    employeeId,
    date: today,
    loginDurationSeconds,
    idleDurationSeconds,
    breakDurationSeconds,
  });

  res.json({ success: true, attendance, productivity });
});

// @desc Start a break
// @route POST /api/tracking/break/start
const startBreak = asyncHandler(async (req, res) => {
  const log = await ActivityLog.create({
    employee: req.user._id,
    status: "on_break",
    startTime: new Date(),
    source: "manual",
  });
  res.status(201).json({ success: true, log });
});

// @desc Resume from break
// @route POST /api/tracking/break/resume
const resumeFromBreak = asyncHandler(async (req, res) => {
  const log = await ActivityLog.findOneAndUpdate(
    { employee: req.user._id, status: "on_break", endTime: null },
    [{ $set: { endTime: new Date(), durationSeconds: { $divide: [{ $subtract: ["$$NOW", "$startTime"] }, 1000] } } }],
    { new: true }
  );
  if (!log) throw new ApiError(400, "No active break session found");
  res.json({ success: true, log });
});

// @desc Report idle session (called by frontend idle-detection hook)
// @route POST /api/tracking/idle
const logIdleSession = asyncHandler(async (req, res) => {
  const { startTime, endTime, reason } = req.body;
  const durationSeconds = (new Date(endTime) - new Date(startTime)) / 1000;

  const session = await IdleSession.create({
    employee: req.user._id,
    date: startOfDay(new Date(startTime)),
    startTime,
    endTime,
    durationSeconds,
    reason,
  });

  res.status(201).json({ success: true, session });
});

module.exports = { clockIn, clockOut, startBreak, resumeFromBreak, logIdleSession };
