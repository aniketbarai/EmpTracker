const express = require("express");
const router = express.Router();
const {
  getEmployees, getEmployeeById, createEmployee, updateEmployee, deleteEmployee,
} = require("../controllers/employeeController");
const { protect, authorize } = require("../middlewares/auth");

router.use(protect);
router.get("/", authorize("admin", "hr", "manager", "super_admin"), getEmployees);
router.get("/:id", getEmployeeById);
router.post("/", authorize("admin", "hr", "super_admin"), createEmployee);
router.put("/:id", authorize("admin", "hr", "super_admin"), updateEmployee);
router.delete("/:id", authorize("admin", "super_admin"), deleteEmployee);

module.exports = router;
