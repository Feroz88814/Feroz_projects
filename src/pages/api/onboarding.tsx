import axios from 'axios'
import { base_url_app } from './base'
import Cookies from 'js-cookie'
import api from './authActions'

export const getAuthTokenHeader = () => {
  const loggedToken = localStorage.getItem('actu_token')

  const cookieToken = Cookies.get('authToken')
  const token = cookieToken || loggedToken
  console.log('rajes', loggedToken, loggedToken)
  const config = {
    headers: {
      'x-clientfingerprint': `${token}`,
    },
  }
  return config
}
export const getUserToken = () => {
  const token = Cookies.get('token')
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  }
  return config
}

export const getAuthToken = () => {
  const token = localStorage.getItem('actu_token')
  const config = {
    headers: { Authorization: `Bearer ${token}` },
  }
  return config
}
const setUserType = (val: string) => {
  localStorage.setItem('user', val)
  return
}
export const getUserType = (key: string) => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem(key)
    return user
  }
}
export const clearSession = () => {
  localStorage.clear()
}
export const getUserTempToken = async () => {
  try {
    const response = await axios.get(
      base_url_app + '/token/genrerate-uniquetoken',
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

export const updateUserType = async (parameter: any) => {
  try {
    const response = await axios.put(
      base_url_app + '/token/update_usertype',
      parameter,
      getAuthTokenHeader(),
    )
    setUserType(parameter?.user_type)
    return response
  } catch (err: any) {
    return err.response
  }
}

export const saveData = async (params: any) => {
  const loggedToken = localStorage.getItem('actu_token')
  const viaLogin = localStorage.getItem('identifiy')
  try {
    if (loggedToken && viaLogin) {
      const response = await api.post(
        base_url_app + '/token/dashboard-update-my-profile',
        params,
      )
      return response
    } else {
      const response = await axios.post(
        base_url_app + '/token/store_data',
        params,
        getAuthTokenHeader(),
      )
      return response
    }
  } catch (err: any) {
    return err.response
  }
}

export const registerAccount = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/user/send-otp',
      params,
      getAuthTokenHeader(),
    )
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
    const response = await axios.post(
      base_url_app + '/token/register',
      params,
      getAuthTokenHeader(),
    )
    if (response?.data?.token) {
      Cookies.set('token', response?.data?.token)
      localStorage.setItem('actu_token', response?.data?.token)
    }
    return response
  } catch (err: any) {
    return err.response
  }
}

export const createAccount = async (params: any) => {
  const loggedToken = localStorage.getItem('actu_token')
  const viaLogin = localStorage.getItem('identifiy')
  try {
    if (loggedToken && viaLogin) {
      const response = await api.post(
        base_url_app + '/token/create-account',
        params,
      )
      return response
    } else {
      const response = await axios.post(
        base_url_app + '/token/create-account',
        params,
        getUserToken(),
      )
      return response
    }
  } catch (err: any) {
    return err.response
  }
}

export const getUserdetails = async () => {
  try {
    const response = await api.get(base_url_app + '/token/get-user-details')
    return response
  } catch (err: any) {
    return err.response
  }
}
export const updateRole = async (option: string) => {
  try {
    const response = await api.put(base_url_app + '/token/update-usertype', {
      user_type: option,
    })
    setUserType(option)
    return response
  } catch (err: any) {
    return err.response
  }
}

export const updateBatchNo = async () => {
  try {
    const response = await api.post(base_url_app + '/token/update-batch')
    return response
  } catch (err: any) {
    return err.response
  }
}

export const updateUserdetails = async () => {
  const token = localStorage.getItem('actu_token')
  try {
    const response: any = await api.get(
      base_url_app + '/token/get-user-details',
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

