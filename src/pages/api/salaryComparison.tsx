import axios from 'axios'
import { base_url_sec } from './base'

export const getCompaniesWithDesignation = async (designation: string, search: string) => {
  try {
    const response = await axios.get(`${base_url_sec}/getCompaniesWithDesignation`, {
      params: { designation, search },
    })
    return response.data     
  } catch (error: any) {
    console.error('Error fetching companies:', error)
    return []                 
  }
}
