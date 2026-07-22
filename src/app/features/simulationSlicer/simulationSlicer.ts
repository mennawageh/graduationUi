import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

export interface Simulation {
  id: string;
  name: string;
  launchDate: string;
  users: number;
  clickRate: number;
  status: "Active" | "Completed" | "Paused"|"Scheduled";
}

interface SimulationState {
  simulations: Simulation[];
}

const initialState: SimulationState = {
  simulations: [],
};

const simulationSlice = createSlice({
  name: "simulations",
  initialState,
  reducers: {
    addSimulation: (
      state,
      action: PayloadAction<Simulation>
    ) => {
      state.simulations.unshift(action.payload);
    },

    removeSimulation: (
      state,
      action: PayloadAction<string>
    ) => {
      state.simulations = state.simulations.filter(
        (s) => s.id !== action.payload
      );
    },
  },
});

export const { addSimulation, removeSimulation } =
  simulationSlice.actions;

export default simulationSlice.reducer;