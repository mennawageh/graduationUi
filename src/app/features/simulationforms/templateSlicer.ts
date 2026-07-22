import { createSlice,type PayloadAction } from "@reduxjs/toolkit";
import type { ILandingPages } from "../../../Data/templates";

interface TemplateState {
  selectedTemplate: ILandingPages | null;
}

const initialState: TemplateState = {
  selectedTemplate: null,
};

const templateSlice = createSlice({
  name: "template",
  initialState,
  reducers: {
    setSelectedTemplate(
      state,
      action: PayloadAction<ILandingPages>
    ) {
      state.selectedTemplate = action.payload;
    },

    clearSelectedTemplate(state) {
      state.selectedTemplate = null;
    },
  },
});

export const {
  setSelectedTemplate,
  clearSelectedTemplate,
} = templateSlice.actions;

export default templateSlice.reducer;