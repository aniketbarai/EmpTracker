import React from "react";
import EmptyState from "@/components/common/EmptyState";
import Skeleton from "@/components/common/Skeleton";

interface Column<T> {
  header: string;
  accessor: (row: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  keyField: (row: T) => string;
}

function DataTable<T>({ columns, data, isLoading, keyField }: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-12 w-full" />
        ))}
      </div>
    );
  }

  if (!data.length) return <EmptyState title="No records found" />;

  return (
    <div className="overflow-x-auto rounded-xl border border-white/10">
      <table className="w-full text-sm">
        <thead className="bg-white/5">
          <tr>
            {columns.map((col) => (
              <th key={col.header} className="text-left px-4 py-3 font-medium text-textlight/70">
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr key={keyField(row)} className="border-t border-white/5 hover:bg-white/5 transition-colors">
              {columns.map((col) => (
                <td key={col.header} className="px-4 py-3">
                  {col.accessor(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
