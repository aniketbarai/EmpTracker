const express = require("express");
const router = express.Router();
const { exportAttendanceReport, exportProductivityReport } = require("../controllers/reportController");
const { protect, authorize } = require("../middlewares/auth");

router.use(protect, authorize("admin", "hr", "manager", "super_admin"));
router.get("/attendance", exportAttendanceReport);
router.get("/productivity", exportProductivityReport);

module.exports = router;
