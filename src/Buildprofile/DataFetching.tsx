import axios from 'axios'
import React from 'react'
import { base_url } from '../pages/api/base'

const Datafetch = (parameter: string) => {
  const [data, setData] = React.useState<any>([])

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

        alert('something went wrong')
      }
    }

    fetchData()
  }, [parameter])

  return { data, error }
}

export default Datafetch
