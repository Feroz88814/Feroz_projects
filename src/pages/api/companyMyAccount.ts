import { base_url_app } from './base'
import api from './companiesAuthactions'

export const changeCompanyPassword = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/company/change-password',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const addTeamMember = async (params: any) => {
  try {
    const response = await api.post(
      base_url_app + '/company/account-control',
      params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const deleteTeamMember = async (params: any) => {
  try {
    const response = await api.delete(
      base_url_app + '/company/delete-team-member/' + params,
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
