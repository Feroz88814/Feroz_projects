import axios from 'axios'
import { base_url_app } from './base'
import { getAuthTokenHeader } from './onboarding'
import Cookies from 'js-cookie'

export const getCompaniesTempToken = async () => {
  try {
    const response = await axios.get(
      base_url_app + '/company/generate-uniquetoken',
    )
    if (response?.data?.data[0]?.jwtToken) {
      Cookies.set('authToken', response?.data?.data[0]?.jwtToken)
    }
    return response
  } catch (err: any) {
    return err.response
  }
}
export const createCompany = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/company/create-company',
      params,
      getAuthTokenHeader(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const registerCompany = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/company/register',
      params,
      getAuthTokenHeader(),
    )
    if (response?.data?.token) {
      localStorage.setItem('actu_token', response?.data?.token)
    }
    return response
  } catch (err: any) {
    return err.response
  }
}
export const otpVerify = async (params: any) => {
  const config = {
    headers: { Authorization: `Bearer ${params.token}` },
  }
  try {
    const response = await axios.post(
      base_url_app + '/company/verify',
      { otp: params.otp },
      config,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const resendOTP = async (params: any) => {
  const config = {
    headers: { Authorization: `Bearer ${params.token}` },
  }
  try {
    const response = await axios.post(
      base_url_app + '/company/resend-otp',
      {},
      config,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const updateCompany = async (params: any) => {
  const token = localStorage.getItem('actu_token')
  try {
    const response = await axios.post(
      base_url_app + '/company/update-company',
      params,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getUserdetails = async () => {
  const token = localStorage.getItem('actu_token')
  try {
    const response: any = await axios.get(
      base_url_app + '/company/get-user-details',
      {
        headers: { Authorization: `Bearer ${token}` },
      },
    )
    if (token && response?.data?.success) {
      localStorage.setItem(
        'userDetails',
        JSON.stringify(response?.data?.data?.[0]),
      )
    }
    return response
  } catch (err: any) {
    return err.response
  }
}

export const connectRequest = async (params: any) => {
  const token = localStorage.getItem('actu_token')
  try {
    const response = await axios.post(
      base_url_app + '/shortlisted-candidatelist/send-request',
      params,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const opportunityRequest = async (params: any) => {
  const token = localStorage.getItem('actu_token')
  try {
    const response = await axios.post(
      base_url_app + '/shortlisted-candidatelist/get-requested-data',
      params,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const acceptConnectionRequest = async (params: any) => {
  const token = localStorage.getItem('actu_token')
  try {
    const response = await axios.post(
      base_url_app + '/shortlisted-candidatelist/update-request-status',
      params,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const offerAccept = async (params: any) => {
  const token = localStorage.getItem('actu_token')
  try {
    const response = await axios.post(
      base_url_app + '/shortlisted-candidatelist/update-offer-status-by-user',
      params,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const shortlistedCompany = async (params: any) => {
  const token = localStorage.getItem('actu_token')
  try {
    const response = await axios.post(
      base_url_app + '/shortlisted-candidatelist/get-candidates-data',
      params,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const interviewCompany = async (params: any) => {
  const token = localStorage.getItem('actu_token')
  try {
    const response = await axios.post(
      base_url_app + '/shortlisted-candidatelist/update-candidate-status',
      params,
      { headers: { Authorization: `Bearer ${token}` } },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
