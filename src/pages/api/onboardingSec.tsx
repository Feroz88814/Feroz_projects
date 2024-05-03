import axios from 'axios'
import { base_url_sec } from './base'

export const getRevenueComparisonData = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getRevenueComparisonData', // api path changed
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
    //alert('something went wrong')
  }
}
export const getRevenueGrowthData = async (params: any) => {
  try {
    const response = await axios.get(base_url_sec + '/getRevenueGrowthData', {
      params,
    })
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getGrossMarginValue = async (params: any) => {
  try {
    const response = await axios.get(base_url_sec + '/getGrossMarginValue', {
      params,
    })
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getEPSGrowthData = async (params: any) => {
  try {
    const response = await axios.get(base_url_sec + '/getEPSGrowthData', {
      params,
    })
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getExecutiveSalaryComparisonData = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getExecSalCompDataWithoutIndstry',
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getExecutiveBonusComparisonData = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getExecutiveBonusComparisonData',
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getAnnualStockGrantComparisonData = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getAnnualStockGrantComparisonData',
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getMAIndex = async (params: any) => {
  try {
    const response = await axios.get(base_url_sec + '/getMAIndex', { params })
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getPVIndex = async (params: any) => {
  try {
    const response = await axios.get(base_url_sec + '/getPVIndex', { params })
    return response
  } catch (err: any) {
    return err.response
  }
}
export const getPMIndex = async (params: any) => {
  try {
    const response = await axios.get(base_url_sec + '/getPMIndex', { params })
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getNoofEmployee = async (params: any) => {
  try {
    const response = await axios.get(
      base_url_sec + '/getEmployeeComparisionData',
      { params },
    )
    return response
  } catch (err: any) {
    return err.response
  }
}

export const getEBITAShare = async (params: any) => {
  try {
    const response = await axios.get(base_url_sec + '/getEBITAShare', {
      params,
    })
    return response
  } catch (err: any) {
    return err.response
  }
}
