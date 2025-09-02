import { configureStore } from '@reduxjs/toolkit'
import titleReducer from '../slices/titleSlice'
import buildprofileReducer from "../slices/buildprofileSlice";
import videoReducer from "../slices/videoSlice";
export const store = configureStore({
  reducer: {
    video: videoReducer,
    title: titleReducer,
    buildprofile: buildprofileReducer,

  },
})

// types for hooks
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch



