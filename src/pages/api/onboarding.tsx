import axios from 'axios'
import { base_url_app } from './base'

export const getUserTempToken = async () => {
  try {
    const response = await axios.get(
      base_url_app + '/token/genrerate-uniquetoken',
    )
    return response
  } catch (err: any) {
    return err.response
    //alert('something went wrong')
  }
}

export const updateUserType = async (parameter: any) => {
  try {
    const response = await axios.put(
      base_url_app + '/token/update_usertype',
      parameter,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const saveData = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/token/store_data',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const registerAccount = async (params: any) => {
  try {
    const response = await axios.post(base_url_app + '/user/send-otp', params)
    return response
  } catch (err: any) {
    return err.response
  }
}

export const verifyOTP = async (params: any) => {
  const config = {
    headers: { Authorization: `Bearer ${params.token}` },
  }
  try {
    const response = await axios.post(
      base_url_app + '/user/verify',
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
      base_url_app + '/user/resend-otp',
      {},
      config,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const createPassword = async (params: any) => {
  try {
    const response = await axios.post(base_url_app + '/token/register', params)
    return response
  } catch (err: any) {
    return err.response
  }
}

export const createAccount = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/token/create-account',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
