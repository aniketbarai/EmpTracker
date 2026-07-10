const Department = require("../models/Department");
const asyncHandler = require("../utils/asyncHandler");
const ApiError = require("../utils/apiError");

const getDepartments = asyncHandler(async (req, res) => {
  const departments = await Department.find().populate("head", "name email");
  res.json({ success: true, departments });
});

const createDepartment = asyncHandler(async (req, res) => {
  const department = await Department.create(req.body);
  res.status(201).json({ success: true, department });
});

const updateDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!department) throw new ApiError(404, "Department not found");
  res.json({ success: true, department });
});

const deleteDepartment = asyncHandler(async (req, res) => {
  const department = await Department.findByIdAndDelete(req.params.id);
  if (!department) throw new ApiError(404, "Department not found");
  res.json({ success: true, message: "Department deleted" });
});

module.exports = { getDepartments, createDepartment, updateDepartment, deleteDepartment };
