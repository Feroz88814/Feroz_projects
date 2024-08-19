// pages/onboarding/role/[role].tsx
import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'
import MatchSuit from '../../../../Companydashboard/dashboard/MatchSuit'
import { getSearchData } from '../../../api/companiesLite'
import ModalOverlay from '../../../../Onboarding/Common/screenOverlay'
import { Gatekeeper } from '../../../../Components/Common/GateKeeper'
import Head from 'next/head'

const MatchedPage = () => {
  const router = useRouter()
  const { match } = router.query
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const searchId = match?.[1]
  const [reload, setReload] = useState(true)
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        if (searchId && reload) {
          const response = await getSearchData(searchId)
          if (response && response.data) {
            setData(response.data)
          } else {
            console.error('Empty response data')
          }
          setReload(false)
        }
        setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        setLoading(false)
      }
    }

    if (searchId) {
      fetchData()
    }
  }, [searchId, reload])
  useRemoveBodyBorder()
  return (
    <div>
      <Gatekeeper>
        <Head>
          <title>Actualized | Matched </title>
        </Head>
        <MatchSuit
          userData={data?.data}
          setReload={setReload}
          setLoading={setLoading}
        />
      </Gatekeeper>
      {loading && <ModalOverlay />}
    </div>
  )
}

export default MatchedPage
