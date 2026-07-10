const User = require("../models/User");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

// @route GET /api/employees  (admin/hr/manager)
const getEmployees = asyncHandler(async (req, res) => {
  const { department, status, search, page = 1, limit = 20 } = req.query;
  const filter = {};
  if (department) filter.department = department;
  if (status) filter.status = status;
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { employeeId: { $regex: search, $options: "i" } },
    ];
  }

  const employees = await User.find(filter)
    .populate("department", "name")
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });

  const total = await User.countDocuments(filter);

  res.json({ success: true, employees, total, page: Number(page), pages: Math.ceil(total / limit) });
});

// @route GET /api/employees/:id
const getEmployeeById = asyncHandler(async (req, res) => {
  const employee = await User.findById(req.params.id).populate("department", "name");
  if (!employee) throw new ApiError(404, "Employee not found");
  res.json({ success: true, employee });
});

// @route POST /api/employees  (admin/hr)
const createEmployee = asyncHandler(async (req, res) => {
  const { name, email, employeeId, password, role, department, designation, manager } = req.body;

  const exists = await User.findOne({ $or: [{ email }, { employeeId }] });
  if (exists) throw new ApiError(409, "Employee with this email or ID already exists");

  const employee = await User.create({
    name, email, employeeId, password, role, department, designation, manager,
  });

  res.status(201).json({ success: true, employee });
});

// @route PUT /api/employees/:id
const updateEmployee = asyncHandler(async (req, res) => {
  const { password, ...updates } = req.body; // password changes go through dedicated flow
  const employee = await User.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!employee) throw new ApiError(404, "Employee not found");
  res.json({ success: true, employee });
});

// @route DELETE /api/employees/:id
const deleteEmployee = asyncHandler(async (req, res) => {
  const employee = await User.findByIdAndUpdate(req.params.id, { status: "inactive" }, { new: true });
  if (!employee) throw new ApiError(404, "Employee not found");
  res.json({ success: true, message: "Employee deactivated" });
});

module.exports = { getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee };
