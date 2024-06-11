import axios from 'axios'
import { base_url_app, base_url_sec } from './base'
import api from './authActions'
import { getAuthToken } from './onboarding'

export const getSessionToken = () => {
  const token = localStorage.getItem('actu_token')
  return token
}
export const getLoggedInUser = () => {
  const userDetails = localStorage.getItem('userDetails')
  return userDetails
}
export const getDashboarddata = async (no?: any) => {
  try {
    const response = await api.get(
      base_url_app + '/token/get-my-data/' + (no || ''),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getConnectData = async (searchId: string) => {
  try {
    const accessToken = getSessionToken()
    const response = await axios.get(
      base_url_app + `/my-search/get-excutive-data/${searchId}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/json',
        },
      },
    )
    return response
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return error.response
    } else {
      console.error('Error:', error)
      return null
    }
  }
}
export const companySizeData = async () => {
  try {
    const response = await api.get(base_url_app + `/token/get-portfolio-data`)
    return response
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return error.response
    } else {
      console.error('Error:', error)
      return null
    }
  }
}

export const getSalaryRatio = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getRevenueToTotalSalRatio?', // api path changed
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
export const changeCurPassword = async (params: any) => {
  try {
    const response = await axios.post(
      base_url_app + '/token/change-password',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
//Job preference post api call
export const jobpreferenceQuetions = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/token/job-prefernce',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getPortfolioexperience = async () => {
  try {
    const response = await api.get(
      base_url_app + '/industry/portfolio-experience-data',
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const prevCompanyDetails = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/industry/create',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const deletePrevCompany = async (id: string) => {
  try {
    const response = await axios.delete(
      base_url_app + '/industry/delete-industry-data/' + id,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getProfileDetails = async () => {
  try {
    const response = await api.get(
      base_url_app + '/token/get-prepopulated-data',
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const changeCurrentDetails = async (formData: any) => {
  try {
    const response = await api.put(
      base_url_app + '/token/update-my-profile',
      formData,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const setDashCommunicationPref = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/token/communication-prefernce',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getExecNews = async () => {
  try {
    const response = await api.get(
      base_url_app + '/my-search/excutive-fetch-notification',
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const offerFeedback = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/shortlisted-candidatelist/create-feedback',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const searchCompanyList = async (params?: any) => {
  try {
    const response = await api.post(
      base_url_app + '/mst-companies/search',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const addNewCompany = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/mst-companies/create',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const acceptConnectionRequest = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/shortlisted-candidatelist/update-request-status',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const offerAccept = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/shortlisted-candidatelist/update-offer-status-by-user',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const markasReadUnreadexe = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/my-search/executive-read-status',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
