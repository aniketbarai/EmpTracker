const express = require("express");
const router = express.Router();
const { getEmployeeDashboard, getAdminDashboard } = require("../controllers/dashboardController");
const { protect, authorize } = require("../middlewares/auth");

router.use(protect);
router.get("/employee", getEmployeeDashboard);
router.get("/admin", authorize("admin", "hr", "manager", "super_admin"), getAdminDashboard);

module.exports = router;
