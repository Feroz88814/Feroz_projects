import { base_url_app } from './base'
import api from './companiesAuthactions'
import { getAuthToken } from './onboarding'

export const getSearchDashboarddata = async () => {
  try {
    const response = await api.get(base_url_app + '/my-search/get-search-data')
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getPortfolio = async () => {
  try {
    const response = await api.get(
      base_url_app + '/company/get-company-lite-data',
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const companyCreateSearch = async (params: any) => {
  try {
    const formVal = {
      disclaimer_accept_status: true,
      candidate_type: params.type,
      // target_industry: params[2].select.map((x: any) => x.value),
      // min_market_cap: params[2].inp1 * 1000000,
      // max_market_cap: params[2].inp2 * 1000000,
      // min_revenue: params[2].inp3 * 1000000,
      // max_revenue: params[2].inp4 * 1000000,
      // expected_focus_area: params[3].select.map((x: any) => x.value),
      // work_experience: params[3].inp1,
      // min_experience_in_role: params[3].inp2,
      // min_experience_in_role_public_company: params[3].inp3,
      // min_compensation: params[3].inp4 * 1000000,
      // max_compensation: params[3].inp5 * 1000000,
      // search_status: true,
      // search_closure_comment: 'Found a suitable job',
      // search_closure_reason: 'Offer accepted',
      // search_closure_time_stamp: '2024-03-23T12:00:00Z',
    }

    const response = await api.post(
      `${base_url_app}/my-search/create-search`,
      formVal,
    )

    return response.data
  } catch (err) {
    console.error('Error in companyCreateSearch:', err)
    throw err
  }
}
export const companyUpdateSearch = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/my-search/update-search',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
// export const salaryDetail = async (params: any) => {
//   const formVal = {
//     shortlisted_id: params,
//     annual_base_salary: params,
//     annual_cash_bonus: params,
//     annual_stock_grant_value: params,
//     stock_option_units: params,
//   }
//   try {
//     const response = await api.post(
//       base_url_app + '/shortlisted-candidatelist/add-salary-details',
//       formVal,
//     )
//     return response
//   } catch (err: any) {
//     return err.response
//   }
// }

export const getLoggedInUser = async () => {
  const token = localStorage.getItem('actu_token')
  const userDetails = localStorage.getItem('userDetails')
  if (token && userDetails) {
    return userDetails && JSON.parse(userDetails)
  } else {
    window.location.href = '/companies/login'
  }
}

export const updateMyprofile = async (data: any) => {
  const config = {
    headers: { 'content-type': 'multipart/form-data' },
  }

  try {
    const response = await api.put(
      base_url_app + '/company/update-my-profile',
      data,
      config,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const updateMycompany = async (data: any) => {
  const config = {
    headers: { 'content-type': 'multipart/form-data' },
  }

  try {
    const response = await api.put(
      base_url_app + '/company/update-company-info',
      data,
      config,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getProfileData = async () => {
  try {
    const response = await api.get(
      base_url_app + '/company/get-prepopulated-data',
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getNews = async () => {
  try {
    const response = await api.get(
      base_url_app + '/my-search/company-fetch-notification',
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

//complete search salary details
export const usersalaryDetails = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/shortlisted-candidatelist/add-salary-details',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const setCommunicationPref = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/company/communication-prefernce',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const searchCompanyData = async (params?: any) => {
  try {
    const response = await api.post(
      base_url_app + '/mst-companies/search',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const createSearchCompanyData = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/mst-companies/create',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const searchCompanyLocationData = async () => {
  try {
    const response = await api.post(
      base_url_app + '/mst-companies/company-location-search',
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const searchAddData = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/mst-companies/create',
      params,
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const searchLocationData = async () => {
  try {
    const response = await api.post(
      base_url_app + '/mst-companies/location-search',
      getAuthToken(),
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getShortlistedhistory = async () => {
  try {
    const response = await api.get(
      base_url_app + '/shortlisted-candidatelist/get-history',
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const makePayment = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/payment/make-payment',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getSearchData = async (searchId: string) => {
  try {
    const response = await api.get(
      base_url_app + `/my-search/get-excutive-data/${searchId}`,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const markasReadUnread = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/my-search/company-read-status',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getsShortListedByID = async (searchId: string) => {
  try {
    const response = await api.get(
      base_url_app + '/shortlisted-candidatelist/all-data/' + searchId,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const sendAcceptAndSearchEmail=async()=>{
  try{
    const res=await api.post(
      base_url_app + '/my-search/accept-and-search',
      {},
      getAuthToken()
    )
    return res
  }catch(err:any){
    return err.response
  }
}