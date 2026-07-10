import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Users, UserCheck, UserX, Award } from "lucide-react";
import { dashboardApi } from "@/api/dashboardApi";
import StatCard from "@/components/charts/StatCard";
import Card from "@/components/common/Card";
import DataTable from "@/components/tables/DataTable";
import Skeleton from "@/components/common/Skeleton";

const AdminDashboard = () => {
  const { data, isLoading } = useQuery({
    queryKey: ["adminDashboard"],
    queryFn: () => dashboardApi.getAdminDashboard(),
  });

  const dashboard = data?.dashboard;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => <Skeleton key={i} className="h-28" />)}
      </div>
    );
  }

  const online = dashboard?.liveStatusBreakdown?.find((s: any) => s._id === "online")?.count ?? 0;
  const idle = dashboard?.liveStatusBreakdown?.find((s: any) => s._id === "idle")?.count ?? 0;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Admin Overview</h1>
        <p className="text-textlight/60 text-sm">Real-time organization monitoring</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard label="Total Employees" value={dashboard?.totalEmployees ?? 0} icon={Users} />
        <StatCard label="Online Now" value={online} icon={UserCheck} accent="text-success" />
        <StatCard label="Idle Now" value={idle} icon={UserX} accent="text-warning" />
        <StatCard label="Late Logins Today" value={dashboard?.lateLoginsToday ?? 0} icon={Award} accent="text-danger" />
      </div>

      <Card>
        <h3 className="font-medium mb-4">Top Performers Today</h3>
        <DataTable
          keyField={(row: any) => row._id}
          columns={[
            { header: "Employee", accessor: (row: any) => row.employee?.name },
            { header: "Productivity", accessor: (row: any) => `${row.productivityPercentage}%` },
          ]}
          data={dashboard?.topPerformers || []}
        />
      </Card>
    </div>
  );
};

export default AdminDashboard;
