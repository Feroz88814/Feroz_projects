import axios from 'axios'
import React from 'react'
import { base_url } from '../pages/api/base'
import { showToast } from '../Components/Common/Methods'

const Datafetch = (parameter: string) => {
  const [data, setData] = React.useState<any>([])
  const [postdata, setPostdata] = React.useState<any>([])
  const [error, setError] = React.useState(null)

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(
          base_url + '/company-onboarding-prelogin',
          {
            'company-type': [parameter],
          },
        )
        setData(response.data.data)
      } catch (err: any) {
        setError(err.message)

        showToast('something went wrong')
      }
    }
    const fetchPostLoginData = async () => {
      try {
        const response = await axios.post(
          base_url + '/company-onboarding-postlogin',
          {
            'company-type': [parameter],
          },
        )
        setPostdata(response.data.data)
      } catch (err: any) {
        showToast('something went wrong')
      }
    }

    fetchData()
    fetchPostLoginData()
  }, [parameter])

  return { data, postdata, error }
}

export default Datafetch
