import axios from 'axios'
import { base_url_sec, base_url_app } from './base'
import Com_api from './companiesAuthactions'
import api from './authActions'
import { extractDesignation } from '../../utils/salaryHelpers'

const SALARY_BASE_URL = `${base_url_app}/salary-comp`

export const getCompaniesWithDesignation = async (
  designation: string,
  search: string,
) => {
  try {
    const response = await axios.get(
      `${base_url_sec}/getCompaniesWithDesignationSalaryStock`,
      {
        params: { designation, search },
      },
    )
    return response.data
  } catch (error: any) {
    console.error('Error fetching companies:', error)
    return []
  }
}

const makeApiRequest = async (
  endpoint: string,
  data: any,
  headers: any = {},
  useComApi: boolean = false,
) => {
  try {
    const apiInstance = useComApi ? Com_api : api

    const response = await apiInstance.post(
      `${SALARY_BASE_URL}/${endpoint}`,
      data,
      {
        headers: {
          'Content-Type': 'application/json',
          ...headers,
        },
      },
    )

    console.log(` API Success (${endpoint}):`, response.data)
    return response.data
  } catch (error: any) {
    console.error(` API Error (${endpoint}):`, error.response || error.message)
    throw error
  }
}
const makeFileUploadRequest = async (
  endpoint: string,
  formData: FormData,
  headers: any = {},
  useComApi: boolean = false,
) => {
  try {
    const apiInstance = useComApi ? Com_api : api

    const response = await apiInstance.post(
      `${SALARY_BASE_URL}/${endpoint}`,
      formData,
      {
        headers: {
          // Don't set Content-Type - browser will set it automatically for FormData
          ...headers,
        },
      },
    )

    console.log(` File Upload API Success (${endpoint}):`, response.data)
    return response.data
  } catch (error: any) {
    console.error(` File Upload API Error (${endpoint}):`, error.response || error.message)
    throw error
  }
}

export const makePayment = async (
  paymentData: any,
  userTempId?: string | null,
  isLoggedIn?: boolean,
) => {
  let endpoint = 'make-payment'
  const headers: any = {}

  if (isLoggedIn) {
    // existing user → use dedicated endpoint
    endpoint = 'exist-user-make-payment'
    // token will be auto-attached from interceptor
  } else if (userTempId) {
    // guest users → fingerprint required
    headers['x-clientfingerprint'] = userTempId
  }

  return makeApiRequest(endpoint, paymentData, headers)
}

// -------------------------
// Create Salary Comparison
// -------------------------
export const createSalaryComparison = async (
  salaryData: any,
  userTempId?: string | null,
  isLoggedIn?: boolean,
  userType?: string,
) => {
  let endpoint = 'create'
  const headers: any = {}

  if (isLoggedIn) {
    endpoint = 'existing-user-create'
  } else if (userTempId) {
    headers['x-clientfingerprint'] = userTempId
  }

  const useComApi = userType === 'companieslite'

  return makeApiRequest(endpoint, salaryData, headers, useComApi)
}

export const getSalaryComparisonById = async (
  comparisonId: string,
  userTempId?: string | null,
  isLoggedIn?: boolean,
) => {
  try {
    const headers: any = {}
    let endpoint = ''

    if (isLoggedIn) {
      endpoint = `exist-user-getSal/${comparisonId}`
      console.log(`Fetching salary comparison for logged-in user: ${endpoint}`)
      const response = await api.get(`${SALARY_BASE_URL}/${endpoint}`, {
        headers,
      })
      console.log('Logged-in user response:', response.data)
      return response.data
    } else if (userTempId) {
      endpoint = `new-user-getSal/${comparisonId}`
      headers['x-clientfingerprint'] = userTempId
      console.log(`Fetching salary comparison for guest user: ${endpoint}`, {
        userTempId,
      })
      const response = await Com_api.get(`${SALARY_BASE_URL}/${endpoint}`, {
        headers,
      })
      console.log('Guest user response:', response.data)
      return response.data
    } else {
      throw new Error(
        'Unable to determine user type for fetching salary comparison',
      )
    }
  } catch (error: any) {
    console.error(
      `Error in getSalaryComparisonById:`,
      error.response?.data || error.message,
    )
    throw error
  }
}
export const getExecutiveSalaryComparisonWithSelectedCompanies = async (
  salaryData: any,
) => {
  try {
    const designation = extractDesignation(salaryData.role)
    const response = await axios.get(
      `${base_url_sec}/getExecutiveSalaryComparisonWithSelectedCompanies`,
      {
        params: {
          designation,
          salary: salaryData.totalSalary,
          selected_companies: salaryData.selectedCompanies.join('; '),
        },
      },
    )
    return response.data
  } catch (error: any) {
    console.error('Error fetching salary comparison:', error)
    throw error
  }
}

export const getExecutiveBonusComparisonWithSelectedCompanies = async (
  data: any,
) => {
  try {
    const designation = extractDesignation(data.role)
    const response = await axios.get(
      `${base_url_sec}/getExecutiveBonusComparisonWithSelectedCompanies`,
      {
        params: {
          designation,
          CashBonusVal: data.cashBonus,
          selected_companies: data.selectedCompanies.join('; '),
        },
      },
    )
    return response.data
  } catch (error: any) {
    console.error('Error fetching bonus comparison:', error)
    throw error
  }
}

export const getExecutiveStockGrantComparisonWithSelectedCompanies = async (
  data: any,
) => {
  try {
    const designation = extractDesignation(data.role)
    const response = await axios.get(
      `${base_url_sec}/getExecutiveStockGrantComparisonWithSelectedCompanies`,
      {
        params: {
          designation,
          AnnualStockGrandVal: data.stockGrant,
          selected_companies: data.selectedCompanies.join('; '),
        },
      },
    )
    return response.data
  } catch (error: any) {
    console.error('Error fetching stock grant comparison:', error)
    throw error
  }
}

export const getTotalCompensationPercentile = async (data: any) => {
  try {
    const designation = extractDesignation(data.role)
    const response = await axios.get(
      `${base_url_sec}/getTotalCompensationPercentile`,
      {
        params: {
          designation,
          total_comp: data.total_comp,
          selected_companies: data.selectedCompanies.join('; '),
        },
      },
    )
    return response.data
  } catch (error: any) {
    console.error('Error fetching total comp percentile:', error)
    throw error
  }
}

export const getCardDetails = async (userType: string = 'executives') => {
  console.log('--userType--', userType)
  try {
    const useComApi = userType === 'companies'
    const apiInstance = useComApi ? Com_api : api
    console.log('--apiInstance--', apiInstance)

    console.log(
      `Fetching card details for userType: ${userType}, using API: ${
        useComApi ? 'Com_api' : 'api'
      }`,
    )

    // Add save_payment_details to request body
    const requestBody = {
      save_payment_details: true,
    }

    const response = await apiInstance.post(
      `${SALARY_BASE_URL}/get-card-details`,
      requestBody,
    )
    console.log('get-card-details API response:', response.data)
    return response.data
  } catch (error: any) {
    console.error(
      'Error fetching card details:',
      error.response?.data || error.message,
    )
    throw error
  }
}

export const shareSalaryReport = async (
  shareData: {
    entity_type: string
    sal_id: string
    email: string
    report_link: string
    report_type?: string
    auto_generated?: boolean
  },
  userTempId?: string | null,
  isLoggedIn?: boolean,
) => {
  let endpoint = 'new-user-share'
  const headers: any = {}

  if (isLoggedIn) {
    endpoint = 'exist-user-share'
  } else if (userTempId) {
    headers['x-clientfingerprint'] = userTempId
  }

  return makeApiRequest(endpoint, shareData, headers)
}

export const updatePayStatus = async (
  paymentId: string,
  userType: string = 'executives',
) => {
  console.log('--userType--', userType)
  try {
    const useComApi = userType === 'companies'
    const apiInstance = useComApi ? Com_api : api
    console.log('--apiInstance--', apiInstance)

    console.log(
      `Updating payment status for userType: ${userType}, using API: ${
        useComApi ? 'Com_api' : 'api'
      }`,
    )

    const requestBody = {
      payment_id: paymentId,
      status: 'inactive',
    }

    const response = await apiInstance.post(
      `${SALARY_BASE_URL}/update-pay-status`,
      requestBody,
    )
    console.log('update-pay-status API response:', response.data)
    return response.data
  } catch (error: any) {
    console.error(
      'Error updating payment status:',
      error.response?.data || error.message,
    )
    throw error
  }
}

export const shareSalaryReportWithFile = async (
  formData: FormData,
  userTempId?: string | null,
  isLoggedIn?: boolean,
  userType?: string,
) => {
  let endpoint = 'new-user-share'
  const headers: any = {}

  if (isLoggedIn) {
    endpoint = 'exist-user-share'
  } else if (userTempId) {
    headers['x-clientfingerprint'] = userTempId
  }

  const useComApi = userType === 'companieslite'

  return makeFileUploadRequest(endpoint, formData, headers, useComApi)
}