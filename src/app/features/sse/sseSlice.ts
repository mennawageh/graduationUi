import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface SSEState {
  executionId: string | null;
  targetEndpoint: string | null;
  raw: any;
  status: "idle" | "connected" | "error";
}

const initialState: SSEState = {
  executionId: null,
  targetEndpoint: null,
  raw: null,
  status: "idle",
};

const sseReducer = createSlice({
  name: "sse",
  initialState,
  reducers: {
    sseConnected: (state) => {
      state.status = "connected";
    },

    sseMessageReceived: (state, action: PayloadAction<any>) => {
      state.raw = action.payload;
      state.executionId = action.payload.execution_id;
    
    },

    sseError: (state) => {
      state.status = "error";
    },

    resetSSE: () => initialState,
  },
});

export const {sseConnected,sseMessageReceived, sseError, resetSSE} = sseReducer.actions;

export default sseReducer.reducer;