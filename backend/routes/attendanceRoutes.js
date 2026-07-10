const express = require("express");
const router = express.Router();
const {
  getMyAttendance, getAllAttendance, approveAttendance,
} = require("../controllers/attendanceController");
const { protect, authorize } = require("../middlewares/auth");

router.use(protect);
router.get("/me", getMyAttendance);
router.get("/", authorize("admin", "hr", "manager", "super_admin"), getAllAttendance);
router.patch("/:id/approve", authorize("admin", "hr", "manager", "super_admin"), approveAttendance);

module.exports = router;
