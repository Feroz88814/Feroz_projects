import axios from 'axios'
import { base_url_sec } from './base'

export const getRevenueComparisonData = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getRevenueComparisonData',
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
    //alert('something went wrong')
  }
}
