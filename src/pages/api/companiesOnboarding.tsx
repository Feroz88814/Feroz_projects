import axios from 'axios'
import { base_url_app } from './base'
import { getAuthTokenHeader, getUserToken } from './onboarding'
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
    //alert('something went wrong')
  }
}

export const createCompany = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/company/create-company',
      params,
      getAuthTokenHeader(),
    )
    if (response?.data?.token) {
      Cookies.set('token', response?.data?.token)
    }
    return response
  } catch (err: any) {
    return err.response
    //alert('something went wrong')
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
    //alert('something went wrong')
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
  try {
    const response = await axios.post(
      base_url_app + '/company/update-company',
      { params },
      getUserToken(),
    )
    return response
  } catch (err: any) {
    return err.response
    //alert('something went wrong')
  }
}
