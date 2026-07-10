const express = require("express");
const router = express.Router();
const {
  clockIn, clockOut, startBreak, resumeFromBreak, logIdleSession,
} = require("../controllers/trackingController");
const { protect } = require("../middlewares/auth");

router.use(protect);
router.post("/clock-in", clockIn);
router.post("/clock-out", clockOut);
router.post("/break/start", startBreak);
router.post("/break/resume", resumeFromBreak);
router.post("/idle", logIdleSession);

module.exports = router;
