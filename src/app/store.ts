import { configureStore } from "@reduxjs/toolkit";
import formReducer from "./features/form/formSlice";
import sseReducer from "./features/sse/sseSlice";
import modalReducer from"./features/simulationforms/modalSlicer";
import trainingSlice from"./features/simulationforms/training";
import schedulingSlice from"./features/simulationforms/schedulingSlicer";
import templateReducer from"./features/simulationforms/templateSlicer";
import simulationSlice from "./features/simulationSlicer/simulationSlicer"
export const store = configureStore({
  reducer: {
    form: formReducer,
    sse: sseReducer,
    modalSelections: modalReducer,
    training:trainingSlice,
    scheduling:schedulingSlice,
     template: templateReducer,
     simulations:simulationSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;