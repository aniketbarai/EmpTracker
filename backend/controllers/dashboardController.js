const User = require("../models/User");
const Attendance = require("../models/Attendance");
const Productivity = require("../models/Productivity");
const ActivityLog = require("../models/ActivityLog");
const asyncHandler = require("../utils/asyncHandler");

const startOfDay = (d = new Date()) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

// @route GET /api/dashboard/employee  - summary for logged-in employee
const getEmployeeDashboard = asyncHandler(async (req, res) => {
  const employeeId = req.user._id;
  const today = startOfDay();

  const [attendance, productivity, weekly] = await Promise.all([
    Attendance.findOne({ employee: employeeId, date: today }),
    Productivity.findOne({ employee: employeeId, date: today }),
    Productivity.find({
      employee: employeeId,
      date: { $gte: new Date(today - 6 * 24 * 60 * 60 * 1000) },
    }).sort({ date: 1 }),
  ]);

  res.json({
    success: true,
    dashboard: {
      todayAttendance: attendance,
      todayProductivity: productivity,
      weeklyTrend: weekly,
    },
  });
});

// @route GET /api/dashboard/admin  - live org overview
const getAdminDashboard = asyncHandler(async (req, res) => {
  const today = startOfDay();

  const [statusCounts, lateCount, topPerformers] = await Promise.all([
    ActivityLog.aggregate([
      { $match: { endTime: null } },
      { $group: { _id: "$status", count: { $sum: 1 } } },
    ]),
    Attendance.countDocuments({ date: today, lateLogin: true }),
    Productivity.aggregate([
      { $match: { date: today } },
      { $sort: { productivityPercentage: -1 } },
      { $limit: 5 },
      {
        $lookup: { from: "users", localField: "employee", foreignField: "_id", as: "employee" },
      },
      { $unwind: "$employee" },
      { $project: { "employee.name": 1, productivityPercentage: 1 } },
    ]),
  ]);

  const totalEmployees = await User.countDocuments({ status: "active", role: "employee" });

  res.json({
    success: true,
    dashboard: {
      totalEmployees,
      liveStatusBreakdown: statusCounts,
      lateLoginsToday: lateCount,
      topPerformers,
    },
  });
});

module.exports = { getEmployeeDashboard, getAdminDashboard };
