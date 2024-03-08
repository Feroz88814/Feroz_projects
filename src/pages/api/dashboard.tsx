import axios from 'axios'
import { base_url_app } from './base'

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
