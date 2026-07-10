const cron = require("node-cron");
const { IDLE_THRESHOLD_MINUTES } = require("../config/constants");
const Notification = require("../models/Notification");
const ActivityLog = require("../models/ActivityLog");

/**
 * Runs every minute. In a real deployment, actual idle detection happens
 * client-side (keyboard/mouse listeners) and is reported via POST /api/tracking/idle.
 * This cron job handles secondary sweeps: e.g. flagging sessions that never
 * received a heartbeat, and dispatching idle-alert notifications.
 */
const startIdleDetectorCron = () => {
  cron.schedule("* * * * *", async () => {
    try {
      const staleThreshold = new Date(Date.now() - IDLE_THRESHOLD_MINUTES * 60 * 1000);
      const staleLogs = await ActivityLog.find({
        status: "online",
        endTime: null,
        updatedAt: { $lt: staleThreshold },
      });

      for (const log of staleLogs) {
        await Notification.create({
          recipient: log.employee,
          type: "idle_alert",
          message: `You have been inactive for over ${IDLE_THRESHOLD_MINUTES} minutes.`,
        });
      }
    } catch (err) {
      console.error("Idle detector cron error:", err.message);
    }
  });
};

module.exports = startIdleDetectorCron;
