import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface BuildProfileState {
  title: string;
}

const initialState: BuildProfileState = {
  title: "",
};

const buildprofileSlice = createSlice({
  name: "buildprofile", 
  initialState,
  reducers: {
    setTitle: (state, action: PayloadAction<string>) => {
      state.title = action.payload;
    },
    clearTitle: (state) => {
      state.title = "";
    },
  },
});

export const { setTitle, clearTitle } = buildprofileSlice.actions;
export default buildprofileSlice.reducer;
