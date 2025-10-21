import { configureStore } from '@reduxjs/toolkit'
import titleReducer from '../slices/titleSlice'
import buildprofileReducer from "../slices/buildprofileSlice";
import comparisonReducer from "../slices/comparisonSlice";
import videoReducer from "../slices/videoSlice";
import salaryReducer from "../slices/salarySlice"
import sidebarReducer from "../slices/sidebarSlice";
export const store = configureStore({
  reducer: {
    video: videoReducer,
    title: titleReducer,
    buildprofile: buildprofileReducer,
    comparison: comparisonReducer,
    salary: salaryReducer,
    sidebar: sidebarReducer,

  },
})

// types for hooks
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch



