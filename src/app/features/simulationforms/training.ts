import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
interface TrainingState {
  triggerLatency: string;
  enrollmentTriggerRule: string;
  assignedMicroCourse: string;
  enrollmentInvitationPreview: string;
}

const initialState: TrainingState = {
  triggerLatency: "",
  enrollmentTriggerRule: "",
  assignedMicroCourse: "",
  enrollmentInvitationPreview: "",
};

interface UpdateFieldPayload {
  key: keyof TrainingState;
  value: string;
}

const trainingSlice = createSlice({
  name: "training",
  initialState,
  reducers: {
    updateTrainingField: (
      state,
      action: PayloadAction<UpdateFieldPayload>
    ) => {
      state[action.payload.key] = action.payload.value;
    },
  },
});

export const { updateTrainingField } = trainingSlice.actions;
export default trainingSlice.reducer;