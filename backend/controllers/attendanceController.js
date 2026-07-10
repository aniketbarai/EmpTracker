const Attendance = require("../models/Attendance");
const asyncHandler = require("../utils/asyncHandler");

// @route GET /api/attendance/me
const getMyAttendance = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const filter = { employee: req.user._id };
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }
  const records = await Attendance.find(filter).sort({ date: -1 });
  res.json({ success: true, records });
});

// @route GET /api/attendance  (admin/hr/manager)
const getAllAttendance = asyncHandler(async (req, res) => {
  const { employee, from, to, status, page = 1, limit = 50 } = req.query;
  const filter = {};
  if (employee) filter.employee = employee;
  if (status) filter.status = status;
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }

  const records = await Attendance.find(filter)
    .populate("employee", "name email employeeId department")
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ date: -1 });

  const total = await Attendance.countDocuments(filter);
  res.json({ success: true, records, total, page: Number(page), pages: Math.ceil(total / limit) });
});

// @route PATCH /api/attendance/:id/approve
const approveAttendance = asyncHandler(async (req, res) => {
  const record = await Attendance.findByIdAndUpdate(
    req.params.id,
    { approvedBy: req.user._id, status: req.body.status || "present" },
    { new: true }
  );
  res.json({ success: true, record });
});

module.exports = { getMyAttendance, getAllAttendance, approveAttendance };
