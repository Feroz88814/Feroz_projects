import { base_url_app } from './base'
import api from './companiesAuthactions'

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
