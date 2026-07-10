const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");
const Attendance = require("../models/Attendance");
const Productivity = require("../models/Productivity");
const asyncHandler = require("../utils/asyncHandler");

// @route GET /api/reports/attendance?format=pdf|excel|csv
const exportAttendanceReport = asyncHandler(async (req, res) => {
  const { from, to, format = "pdf" } = req.query;
  const filter = {};
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }

  const records = await Attendance.find(filter).populate("employee", "name email employeeId");

  if (format === "excel" || format === "csv") {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Attendance");
    sheet.columns = [
      { header: "Employee", key: "name", width: 25 },
      { header: "Date", key: "date", width: 15 },
      { header: "Login", key: "login", width: 20 },
      { header: "Logout", key: "logout", width: 20 },
      { header: "Working Hours", key: "hours", width: 15 },
      { header: "Status", key: "status", width: 15 },
    ];
    records.forEach((r) => {
      sheet.addRow({
        name: r.employee?.name,
        date: r.date?.toISOString().slice(0, 10),
        login: r.loginTime?.toISOString() || "-",
        logout: r.logoutTime?.toISOString() || "-",
        hours: r.workingHours,
        status: r.status,
      });
    });

    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=attendance_report.xlsx");
    await workbook.xlsx.write(res);
    return res.end();
  }

  // default: PDF
  const doc = new PDFDocument({ margin: 40 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=attendance_report.pdf");
  doc.pipe(res);

  doc.fontSize(18).text("Attendance Report", { align: "center" });
  doc.moveDown();
  records.forEach((r) => {
    doc
      .fontSize(10)
      .text(
        `${r.employee?.name || "N/A"} | ${r.date?.toISOString().slice(0, 10)} | ${r.status} | ${r.workingHours}h`
      );
  });
  doc.end();
});

// @route GET /api/reports/productivity?format=pdf|excel
const exportProductivityReport = asyncHandler(async (req, res) => {
  const { from, to, format = "pdf" } = req.query;
  const filter = {};
  if (from || to) {
    filter.date = {};
    if (from) filter.date.$gte = new Date(from);
    if (to) filter.date.$lte = new Date(to);
  }
  const records = await Productivity.find(filter).populate("employee", "name email");

  if (format === "excel") {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("Productivity");
    sheet.columns = [
      { header: "Employee", key: "name", width: 25 },
      { header: "Date", key: "date", width: 15 },
      { header: "Productive Hours", key: "hours", width: 18 },
      { header: "Productivity %", key: "pct", width: 18 },
    ];
    records.forEach((r) => {
      sheet.addRow({
        name: r.employee?.name,
        date: r.date?.toISOString().slice(0, 10),
        hours: (r.productiveSeconds / 3600).toFixed(2),
        pct: r.productivityPercentage,
      });
    });
    res.setHeader("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
    res.setHeader("Content-Disposition", "attachment; filename=productivity_report.xlsx");
    await workbook.xlsx.write(res);
    return res.end();
  }

  const doc = new PDFDocument({ margin: 40 });
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", "attachment; filename=productivity_report.pdf");
  doc.pipe(res);
  doc.fontSize(18).text("Productivity Report", { align: "center" });
  doc.moveDown();
  records.forEach((r) => {
    doc.fontSize(10).text(`${r.employee?.name || "N/A"} | ${r.date?.toISOString().slice(0, 10)} | ${r.productivityPercentage}%`);
  });
  doc.end();
});

module.exports = { exportAttendanceReport, exportProductivityReport };
