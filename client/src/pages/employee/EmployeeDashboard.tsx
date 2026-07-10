import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Clock, Timer, Coffee, TrendingUp } from "lucide-react";
import { dashboardApi } from "@/api/dashboardApi";
import { trackingApi } from "@/api/trackingApi";
import StatCard from "@/components/charts/StatCard";
import ProductivityLineChart from "@/components/charts/ProductivityLineChart";
import Card from "@/components/common/Card";
import Button from "@/components/common/Button";
import Skeleton from "@/components/common/Skeleton";
import { useIdleDetection } from "@/hooks/useIdleDetection";

const EmployeeDashboard = () => {
  useIdleDetection(); // silently tracks + reports idle sessions in the background

  const { data, isLoading, refetch } = useQuery({
    queryKey: ["employeeDashboard"],
    queryFn: () => dashboardApi.getEmployeeDashboard(),
  });

  const dashboard = data?.dashboard;

  const handleClockIn = async () => {
    await trackingApi.clockIn();
    refetch();
  };
  const handleClockOut = async () => {
    await trackingApi.clockOut();
    refetch();
  };

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />)}
      </div>
    );
  }

  const productivePct = dashboard?.todayProductivity?.productivityPercentage ?? 0;
  const workingHours = dashboard?.todayAttendance?.workingHours ?? 0;
  const idleSeconds = dashboard?.todayProductivity?.idleDurationSeconds ?? 0;
  const breakSeconds = dashboard?.todayProductivity?.breakDurationSeconds ?? 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Good day 👋</h1>
          <p className="text-textlight/60 text-sm">Here's your activity summary for today</p>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" onClick={handleClockIn}>Clock In</Button>
          <Button variant="danger" onClick={handleClockOut}>Clock Out</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Working Hours" value={`${workingHours}h`} icon={Clock} />
        <StatCard label="Idle Time" value={`${Math.round(idleSeconds / 60)}m`} icon={Timer} accent="text-warning" />
        <StatCard label="Break Time" value={`${Math.round(breakSeconds / 60)}m`} icon={Coffee} accent="text-secondary" />
        <StatCard label="Productivity" value={`${productivePct}%`} icon={TrendingUp} accent="text-success" />
      </div>

      <Card>
        <h3 className="font-medium mb-4">Weekly Productivity Trend</h3>
        <ProductivityLineChart
          data={(dashboard?.weeklyTrend || []).map((p: any) => ({
            date: new Date(p.date).toLocaleDateString(undefined, { weekday: "short" }),
            productivityPercentage: p.productivityPercentage,
          }))}
        />
      </Card>
    </div>
  );
};

export default EmployeeDashboard;
