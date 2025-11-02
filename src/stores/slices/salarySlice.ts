// stores/slices/salarySlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface SalaryFormValues {
  companySearch: string
  base_salary: string
  cash_bonus: string
  stock_grant: string
  role: string
  totalSalary: number
  selectedCompanies: string[]
}

interface CardDetails {
  scheme: string
  type: string
  issuer: string
  cardTier: string
  country: string
  loading: boolean
}

interface SalaryState {
  cardType: string | null
  cardDetails: CardDetails
  currentSalary: SalaryFormValues | null
  expectedSalary: SalaryFormValues | null
  userEmail: string | null
}

const initialCardDetails: CardDetails = {
  scheme: '',
  type: '',
  issuer: '',
  cardTier: '',
  country: '',
  loading: false
}

const initialState: SalaryState = {
  cardType: null,
  cardDetails: initialCardDetails,
  currentSalary: null,
  expectedSalary: null,
  userEmail: null,
}

const salarySlice = createSlice({
  name: 'salary',
  initialState,
  reducers: {
    setCurrentSalary(state, action: PayloadAction<SalaryFormValues>) {
      state.currentSalary = action.payload
    },
    setExpectedSalary(state, action: PayloadAction<SalaryFormValues>) {
      state.expectedSalary = action.payload
    },
    setUserEmail(state, action: PayloadAction<string>) {
      state.userEmail = action.payload
    },
    setCardType(state, action: PayloadAction<string | null>) {
      state.cardType = action.payload
    },
    setCardDetails(state, action: PayloadAction<Partial<CardDetails>>) {
      state.cardDetails = { ...state.cardDetails, ...action.payload }
    },
    setCardDetailsLoading(state, action: PayloadAction<boolean>) {
      state.cardDetails.loading = action.payload
    },
    resetCardDetails(state) {
      state.cardDetails = initialCardDetails
      state.cardType = null
    },
    clearUserEmail(state) {
      state.userEmail = null
    },
    clearSalary(state) {
      state.currentSalary = null
      state.expectedSalary = null
      state.userEmail = null
      state.cardDetails = initialCardDetails
      state.cardType = null
    },

    clearUserEnteredData: (state) => {
      state.expectedSalary = null;
      state.userEmail = null;
      state.cardDetails = initialCardDetails;
      state.cardType = null;
      state.currentSalary = null;
    },
  },
})

export const {
  setCurrentSalary,
  setExpectedSalary,
  clearSalary,
  clearUserEnteredData,
  setUserEmail,
  clearUserEmail,
  setCardType,
  setCardDetails,
  setCardDetailsLoading,
  resetCardDetails,
} = salarySlice.actions
export default salarySlice.reducer