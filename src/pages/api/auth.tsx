import axios from 'axios'
import { base_url_app } from './base'
import Cookies from 'js-cookie'

export const authLogin = async (credentials: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/token/login',
      credentials,
    )
    const { token, refreshToken, userdetails, success } = response.data
    if (token && refreshToken && userdetails && success === true) {
      localStorage.setItem('actu_token', token)
      localStorage.setItem('userDetails', JSON.stringify(userdetails[0]))
      localStorage.setItem('refreshToken', refreshToken)
      localStorage.setItem('identifiy', 'yes')
      return response
    } else {
      return response
    }
    // Redirect or perform other actions upon successful login
  } catch (error) {
    return error
    // Handle login error
  }
}

export const authLogout = () => {
  try {
    localStorage.removeItem('actu_token')
    localStorage.removeItem('userDetails')
    localStorage.removeItem('refreshToken')
    localStorage.removeItem('identifiy')
    localStorage.removeItem('80%data')
    localStorage.removeItem('user')
    localStorage.removeItem('revenue')
    localStorage.removeItem('industry')
    Cookies.remove('authToken', { path: '' })
    Cookies.remove('token', { path: '' })
    return true
  } catch (error) {
    return false
    // Handle login error
  }
}

export const companyAuthLogin = async (credentials: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/company/login',
      credentials,
    )
    const { token, refreshToken, userdetails, success } = response.data
    if (token && refreshToken && userdetails && success === true) {
      localStorage.setItem('actu_token', token)
      localStorage.setItem('userDetails', JSON.stringify(userdetails[0]))
      localStorage.setItem('refreshToken', refreshToken)
      return response
    } else {
      return response
    }
    // Redirect or perform other actions upon successful login
  } catch (error) {
    return error
    // Handle login error
  }
}
