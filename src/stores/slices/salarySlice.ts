// stores/slices/salarySlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit"

interface SalaryFormValues {
  companySearch: string
  base_salary: string
  cash_bonus: string
  stock_grant: string
  role: string
  totalSalary: number
  selectedCompanies: string[]
}

interface SalaryState {
  currentSalary: SalaryFormValues | null
  expectedSalary: SalaryFormValues | null
}

const initialState: SalaryState = {
  currentSalary: null,
  expectedSalary: null,
}

const salarySlice = createSlice({
  name: "salary",
  initialState,
  reducers: {
    setCurrentSalary(state, action: PayloadAction<SalaryFormValues>) {
      state.currentSalary = action.payload
    },
    setExpectedSalary(state, action: PayloadAction<SalaryFormValues>) {
      state.expectedSalary = action.payload
    },
    clearSalary(state) {
      state.currentSalary = null
      state.expectedSalary = null
    },
  },
})

export const { setCurrentSalary, setExpectedSalary, clearSalary } =
  salarySlice.actions
export default salarySlice.reducer
