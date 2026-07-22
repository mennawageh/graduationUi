import type { Employee } from "../../../types";
import { employeeColumns } from "../../../tables/employeesCols";
import {
  flexRender,
  getCoreRowModel,
  type RowSelectionState,
  useReactTable,
} from "@tanstack/react-table";
import { useEffect, useMemo, useState } from "react";

interface EmployeeTableProps {
  data: Employee[];
  onSelectionChange?: (selected: Employee[]) => void;
  selectable?: boolean;
  scrollable?: boolean;
}

const EmployeeTable = ({
  data,
  onSelectionChange,
  selectable = true,
  scrollable = true,
}: EmployeeTableProps) => {
  const [rowSelection, setRowSelection] =
    useState<RowSelectionState>({});

  const columns = useMemo(() => {
    return selectable
      ? employeeColumns
      : employeeColumns.filter((col) => col.id !== "select");
  }, [selectable]);

  const table = useReactTable({
    data,
    columns,
    state: {
      rowSelection,
    },
    enableRowSelection: selectable,
    onRowSelectionChange: setRowSelection,
    getCoreRowModel: getCoreRowModel(),
  });

  useEffect(() => {
    if (!selectable) return;

    const selectedRows = table
      .getSelectedRowModel()
      .rows.map((row) => row.original);

    onSelectionChange?.(selectedRows);
  }, [rowSelection, table, onSelectionChange, selectable]);

  return (
    <div className="overflow-hidden rounded-xl border border-secondary-ob">
      <div
        className={
          scrollable ? "max-h-105 overflow-y-auto" : ""
        }
      >
        <table className="w-full border-collapse">
          <thead className="sticky top-0 z-10 bg-bg-card">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="border-b border-secondary-ob px-4 py-3 text-left text-sm font-semibold"
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>

          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr
                key={row.id}
                className="transition hover:bg-secondary-ob"
              >
                {row.getVisibleCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="border-b border-secondary-ob px-4 py-3 text-sm"
                  >
                    {flexRender(
                      cell.column.columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectable && (
        <div className="flex items-center justify-between border-t border-secondary-ob px-4 py-3 text-sm">
          <span>
            Selected: {table.getSelectedRowModel().rows.length}
          </span>

          <span>
            Total: {table.getRowModel().rows.length}
          </span>
        </div>
      )}
    </div>
  );
};

export default EmployeeTable;