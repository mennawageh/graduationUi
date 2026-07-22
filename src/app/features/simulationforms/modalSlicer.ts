import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Employee } from "../../../types";

export type Departments =
  | "IT"
  | "Finance"
  | "Human Resources"
  | "Marketing"
  | "Cyber Security"
  | "Software Engineering"
  | "Operations"
  | "Sales"
  | "Legal"
  | "Customer Support";

interface State {
  employeesSelection: any;
  selectedEmployees: Record<Departments, Employee[]>;
}

const initialState: State = {
  selectedEmployees: {
    IT: [],
    Finance: [],
    "Human Resources": [],
    Marketing: [],
    "Cyber Security": [],
    "Software Engineering": [],
    Operations: [],
    Sales: [],
    Legal: [],
    "Customer Support": [],
  },
  employeesSelection: undefined
};

const modalSlice = createSlice({
  name: "employeesSelection",
  initialState,
  reducers: {
    setDepartmentEmployees: (
      state,
      action: PayloadAction<{ department: Departments; employees: Employee[] }>
    ) => {
      state.selectedEmployees[action.payload.department] =
        action.payload.employees;
    },

    resetAll: () => initialState,
  },
});

export const { setDepartmentEmployees, resetAll } = modalSlice.actions;

export default modalSlice.reducer;