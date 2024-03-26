import axios from 'axios'
import React from 'react'
import { base_url } from '../pages/api/base'
import { showToast } from '../Components/Common/Methods'

const Datafetch = (parameter: string) => {
  const [data, setData] = React.useState<any>([])

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.post(base_url + '/csute-onboarding', {
          csutes: [parameter],
        })
        setData(response.data.data)
      } catch (err: any) {
        showToast('something went wrong, please try again')
      }
    }

    fetchData()
  }, [parameter])

  return { data }
}

export default Datafetch
