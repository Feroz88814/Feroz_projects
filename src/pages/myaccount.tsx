import React from 'react'
import axios from 'axios'
import MyAccountCompanies from '../Components/MyAccount/Companies'
import { base_url } from './api/base'

function myaccount({ data, error }: any) {
  console.log('raj', data, error)
  return (
    <>
      <MyAccountCompanies />
    </>
  )
}

export default myaccount

export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/myaccount`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
