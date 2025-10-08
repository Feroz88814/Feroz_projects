import axios from 'axios'
import { base_url_sec, base_url_app } from './base'


const SALARY_BASE_URL = `${base_url_app}/salary-comp`

export const getCompaniesWithDesignation = async (designation: string, search: string) => {
  try {
    const response = await axios.get(`${base_url_sec}/getCompaniesWithDesignation`, {
      params: { designation, search },
    })
    return response.data     
  } catch (error: any) {
    console.error('Error fetching companies:', error)
    return []                 
  }
}


const makeApiRequest = async (endpoint: string, data: any, headers: any = {}) => {
  const defaultHeaders = {
    'Content-Type': 'application/json',
    ...headers
  }

  console.log(` API Request to ${endpoint}:`, {
    url: `${SALARY_BASE_URL}/${endpoint}`,
    headers: defaultHeaders,
    body: data
  })

  const response = await fetch(`${SALARY_BASE_URL}/${endpoint}`, {
    method: 'POST',
    headers: defaultHeaders,
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorText = await response.text()
    console.error(`API Error (${endpoint}):`, {
      status: response.status,
      statusText: response.statusText,
      error: errorText
    })
    throw new Error(`${endpoint} failed: ${response.status} ${response.statusText}`)
  }

  const responseData = await response.json()
  console.log(` API Success (${endpoint}):`, responseData)
  return responseData
}

// Payment API
export const makePayment = async (paymentData: any, userTempId?: string | null) => {
  const headers: any = {}


  if (userTempId) {
    headers['x-clientfingerprint'] = userTempId
  }

  return makeApiRequest('make-payment', paymentData, headers)
}

// Create Salary Comparison API
export const createSalaryComparison = async (salaryData: any, userTempId?: string | null, isLoggedIn?: boolean) => {
  const headers: any = {}

  // Add temp token only for non-logged in users
  if (userTempId && !isLoggedIn) {
    headers['x-clientfingerprint'] = userTempId
  }

  // For logged in users, add authentication header here when needed
  // if (isLoggedIn) {
  //   headers['Authorization'] = `Bearer ${getAuthToken()}`
  // }

  return makeApiRequest('create', salaryData, headers)
}