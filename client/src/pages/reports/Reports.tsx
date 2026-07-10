import React from "react";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import { API_BASE_URL } from "@/constants";

const Reports = () => (
  <Card>
    <h2 className="text-lg font-semibold mb-4">Export Reports</h2>
    <div className="flex gap-3">
      <a href={`${API_BASE_URL}/reports/attendance?format=pdf`} target="_blank" rel="noreferrer">
        <Button variant="secondary">Attendance PDF</Button>
      </a>
      <a href={`${API_BASE_URL}/reports/productivity?format=excel`} target="_blank" rel="noreferrer">
        <Button variant="secondary">Productivity Excel</Button>
      </a>
    </div>
  </Card>
);

export default Reports;
