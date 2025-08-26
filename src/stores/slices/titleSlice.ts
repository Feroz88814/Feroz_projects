import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface TitleState {
  currentTitle: string
}

const initialState: TitleState = {
  currentTitle: '', // default empty
}

const titleSlice = createSlice({
  name: 'title',
  initialState,
  reducers: {
    setTitle: (state, action: PayloadAction<string>) => {
      state.currentTitle = action.payload
    },
  },
})

export const { setTitle } = titleSlice.actions
export default titleSlice.reducer
