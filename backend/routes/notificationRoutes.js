const express = require("express");
const router = express.Router();
const { getMyNotifications, markAsRead, createAnnouncement } = require("../controllers/notificationController");
const { protect, authorize } = require("../middlewares/auth");

router.use(protect);
router.get("/", getMyNotifications);
router.patch("/:id/read", markAsRead);
router.post("/announcement", authorize("admin", "hr", "super_admin"), createAnnouncement);

module.exports = router;
