const Productivity = require("../models/Productivity");
const asyncHandler = require("../utils/asyncHandler");

// @route GET /api/productivity/me
const getMyProductivity = asyncHandler(async (req, res) => {
  const { from, to } = req.query;
  const filter = { employee: req.user._id };
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }
  const records = await Productivity.find(filter).sort({ date: -1 });
  res.json({ success: true, records });
});

// @route GET /api/productivity/team  (manager/admin)
const getTeamProductivity = asyncHandler(async (req, res) => {
  const { department, from, to } = req.query;
  const match = {};
  if (from || to) {
    match.date = {};
    if (from) match.date.$gte = new Date(from);
    if (to) match.date.$lte = new Date(to);
  }

  const pipeline = [
    { $match: match },
    {
      $lookup: {
        from: "users",
        localField: "employee",
        foreignField: "_id",
        as: "employeeInfo",
      },
    },
    { $unwind: "$employeeInfo" },
  ];

  if (department) {
    pipeline.push({ $match: { "employeeInfo.department": department } });
  }

  pipeline.push({
    $group: {
      _id: "$employee",
      name: { $first: "$employeeInfo.name" },
      avgProductivity: { $avg: "$productivityPercentage" },
      totalProductiveSeconds: { $sum: "$productiveSeconds" },
    },
  });
  pipeline.push({ $sort: { avgProductivity: -1 } });

  const rankings = await Productivity.aggregate(pipeline);
  res.json({ success: true, rankings });
});

module.exports = { getMyProductivity, getTeamProductivity };
