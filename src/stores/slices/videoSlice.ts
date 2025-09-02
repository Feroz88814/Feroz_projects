import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface VideoState {
  isVideoSmall: boolean;
}

const initialState: VideoState = {
  isVideoSmall: false,
};

const videoSlice = createSlice({
  name: "video",
  initialState,
  reducers: {
    setIsVideoSmall: (state, action: PayloadAction<boolean>) => {
      state.isVideoSmall = action.payload;
    },
  },
});

export const { setIsVideoSmall } = videoSlice.actions;
export default videoSlice.reducer;
