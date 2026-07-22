import { createColumnHelper } from "@tanstack/react-table";
import type { Employee } from "../types";
import State from "../components/UI/states";

const columnHelper = createColumnHelper<Employee>();
export const employeeColumns = [
  columnHelper.display({
    id: "select",

    header: ({ table }) => (
      <input
        type="checkbox"
        checked={table.getIsAllRowsSelected()}
        onChange={table.getToggleAllRowsSelectedHandler()}
      />
    ),

    cell: ({ row }) => (
      <input
        type="checkbox"
        checked={row.getIsSelected()}
        onChange={row.getToggleSelectedHandler()}
      />
    ),
  }),

  columnHelper.accessor("name", {
    header: "Name",
  }),

  columnHelper.accessor("department", {
    header: "Department",
  }),
  columnHelper.accessor("behaviorPattern", {
    header: " Behavior Pattern",
  }),

  columnHelper.accessor("lastSimulationResult", {
    header: "Last Simulation Result",
     cell: ({ getValue }) => {
    const value = getValue();
    let style = "";
    switch (value) {
      case "Passed":
        style = "green";
        break;
      case "Failed":
        style = "red";
        break;
      case "Warning":
        style = "yellow";
        break;
    }
    return <State text={value} style={style}  />;
  },
  }),

  columnHelper.accessor("riskLevel", {
    header: "Risk Level",
  }),

  columnHelper.accessor("trainingStatus", {
    header: "Training Status",
    cell: ({ getValue }) => {
    const value = getValue();
    let style = "";
    switch (value) {
      case "Completed":
        style = "green";
        break;
      case "Pending":
        style = "yellow";
        break;
      case "In Progress":
        style = "blue";
        break;
    }
    return <State text={value} style={style} />;
  },
  }),
];   