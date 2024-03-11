import axios from 'axios'
import { base_url_app, base_url_sec } from './base'

export const getSessionToken = () => {
  const token = localStorage.getItem('actu_token')
  return token
}
export const getLoggedInUser = () => {
  const userDetails = localStorage.getItem('userDetails')
  return userDetails
}
export const getDashboarddata = async () => {
  const config = {
    headers: { Authorization: `Bearer ` + getSessionToken() },
  }
  console.log(config, 'config')
  try {
    const response = await axios.get(
      base_url_app + '/token/get-my-data',
      config,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getSalaryRatio = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getSalaryToRevenueRatio', // api path changed
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getEmpsalaryRatio = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getSalaryToRevenueRatio', // api path changed
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getProfitRatio = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getProfitToSalaryRatio', // api path changed
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getBaseSalToTotSalRatio = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getBaseSalToTotSalRatio', // api path changed
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getBonusToTotSalRatio = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getBonusToTotSalRatio', // api path changed
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getAnualStockGrant2TotSalRatio = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getAnualStockGrant2TotSalRatio', // api path changed
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
