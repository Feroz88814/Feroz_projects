// pages/onboarding/role/[role].tsx
import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'
import MatchSuit from '../../../../Companydashboard/dashboard/MatchSuit'
import { getSearchData } from '../../../api/companiesLite'
import ModalOverlay from '../../../../Onboarding/Common/screenOverlay'
import { Gatekeeper } from '../../../../Components/Common/GateKeeper'
import Head from 'next/head'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'
import FlickrLoader from '../../../../Companydashboard/Common/fickrLoader'

const MatchedPage = () => {
  const router = useRouter()
  const { match } = router.query
  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState<boolean>(false)
  const [reload, setReload] = useState(true)
  const [overlayMessage, setOverlayMessage] = useState('')
  const [isConnectTriggered, setIsConnectTriggered] = useState(false)
  const searchId = Array.isArray(match) ? match[1] : undefined

  useEffect(() => {
    let isMounted = true
    const fetchData = async () => {
      if (!searchId || !reload) return
      setLoading(true)
      setOverlayMessage((prev) =>
        isConnectTriggered
          ? prev
          : 'Your executive shortlist is seconds away...',
      )
      try {
        const response = await getSearchData(searchId)
        if (response?.data && isMounted) {
          setData(response.data)

          setReload(false)
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        if (isMounted) {
          setLoading(false)
          setIsConnectTriggered(false)
          setOverlayMessage('')
        }
      }
    }
    fetchData()
    return () => {
      isMounted = false
    }
  }, [searchId, reload])

  useRemoveBodyBorder()

  return (
    <div>
      <Gatekeeper>
        <Head>
          <title>Actualized | Matched</title>
        </Head>
        <MatchSuit
          userData={data?.data}
          setReload={setReload}
          setLoading={setLoading}
          setData={setData}
          setOverlayMessage={setOverlayMessage}
          setIsConnectTriggered={setIsConnectTriggered}
        />
      </Gatekeeper>
      {(loading || isConnectTriggered) && (
        <>
          <ModalOverlay />
          <FlickrLoader />
          <div className={styles.loadingTextOverlay}>
            <p>{overlayMessage}</p>
          </div>
        </>
      )}
    </div>
  )
}

export default MatchedPage
