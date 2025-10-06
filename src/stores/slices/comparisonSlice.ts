import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface ComparisonState {
  roleErrorMsg: string
  companyList: string[]
}

const initialState: ComparisonState = {
  roleErrorMsg: '',
  companyList: [],
}

export const ComparisonSlice = createSlice({
  name: 'role',
  initialState,
  reducers: {
    setRoleErrorMsg: (state, action: PayloadAction<string>) => {
      state.roleErrorMsg = action.payload
    },
    setCompanyList: (state, action: PayloadAction<string[]>) => {
      state.companyList = action.payload
    },
    clearRoleErrorMsg: (state) => {
      state.roleErrorMsg = ''
    },
  },
})

export const { setRoleErrorMsg, setCompanyList, clearRoleErrorMsg } = ComparisonSlice.actions
export default ComparisonSlice.reducer
