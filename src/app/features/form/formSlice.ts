import { createSlice,  type PayloadAction } from "@reduxjs/toolkit";
import type { FormData } from "./formSchema";

interface FormState {
  name: ReactNode;
  description: ReactNode;
  data: FormData | null;
}

const initialState: FormState = {
  data: null,
};

const formSlice = createSlice({
  name: "form",
  initialState,
  reducers: {
    submitForm: (state, action: PayloadAction<FormData>) => {
      state.data = action.payload;
    },
    resetForm: (state) => {
      state.data = null;
    },
  },
});

export const { submitForm, resetForm } = formSlice.actions;
export default formSlice.reducer;