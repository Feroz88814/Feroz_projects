import axios from 'axios'
import { base_url_app } from './base'
import { getAuthToken } from './onboarding'

export const changeCompanyPassword = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/company/change-password',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const offerFeedback = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/shortlisted-candidatelist/create-feedback',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}