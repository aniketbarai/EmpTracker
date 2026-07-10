const express = require("express");
const router = express.Router();
const { getMyProductivity, getTeamProductivity } = require("../controllers/productivityController");
const { protect, authorize } = require("../middlewares/auth");

router.use(protect);
router.get("/me", getMyProductivity);
router.get("/team", authorize("admin", "hr", "manager", "super_admin"), getTeamProductivity);

module.exports = router;
