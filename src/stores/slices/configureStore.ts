import { configureStore } from '@reduxjs/toolkit'
import titleReducer from '../slices/titleSlice'
import buildprofileReducer from "../slices/buildprofileSlice";
export const store = configureStore({
  reducer: {
    title: titleReducer,
    buildprofile: buildprofileReducer,

  },
})

// types for hooks
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch



