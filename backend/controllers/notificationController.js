const Notification = require("../models/Notification");
const asyncHandler = require("../utils/asyncHandler");

const getMyNotifications = asyncHandler(async (req, res) => {
  const notifications = await Notification.find({ recipient: req.user._id }).sort({ createdAt: -1 }).limit(50);
  res.json({ success: true, notifications });
});

const markAsRead = asyncHandler(async (req, res) => {
  await Notification.findOneAndUpdate({ _id: req.params.id, recipient: req.user._id }, { isRead: true });
  res.json({ success: true });
});

const createAnnouncement = asyncHandler(async (req, res) => {
  const { recipientIds, message } = req.body;
  const docs = recipientIds.map((recipient) => ({ recipient, type: "announcement", message }));
  await Notification.insertMany(docs);
  res.status(201).json({ success: true, message: "Announcement sent" });
});

module.exports = { getMyNotifications, markAsRead, createAnnouncement };
