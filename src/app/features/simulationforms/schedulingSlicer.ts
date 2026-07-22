import { createSlice,type PayloadAction } from "@reduxjs/toolkit";

export interface SchedulingState {
  deploymentMethod: string;
  launchSchedule: string;
  launchDate: string;
  campaignDuration: string;
}

const initialState: SchedulingState = {
  deploymentMethod: "",
  launchSchedule: "",
  launchDate: "",
  campaignDuration: "",
};

interface UpdateFieldPayload {
  key: keyof SchedulingState;
  value: string;
}

const schedulingSlice = createSlice({
  name: "scheduling",
  initialState,
  reducers: {
    updateSchedulingField: (
      state,
      action: PayloadAction<UpdateFieldPayload>
    ) => {
      state[action.payload.key] = action.payload.value;
    },
  },
});

export const { updateSchedulingField } = schedulingSlice.actions;

export default schedulingSlice.reducer;
