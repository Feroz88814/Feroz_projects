import React, { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import CFO from '../../../../Companydashboard/dashboard/Csuit/CFO'
import {
  showToast,
  useRemoveBodyBorder,
} from '../../../../Components/Common/Methods'
import { Gatekeeper } from '../../../../Components/Common/GateKeeper'
import { useParams } from 'next/navigation'
import { getsShortListedByID } from '../../../api/companiesLite'
import ModalOverlay from '../../../../Onboarding/Common/screenOverlay'
import Head from 'next/head'

const RolesPage = () => {
  const router = useRouter()
  const { userData }: any = router.query
  const [userDataObj, setUserDataObj] = useState<any>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const { croles } = router.query

  const params = useParams()
  const searchId = params?.croles?.[1] || croles?.[1] || userData?._id
  useEffect(() => {
    try {
      if (searchId) {
        setLoading(true)
        getsShortListedByID(searchId).then((res: any) => {
          setUserDataObj(res?.data?.data?.[0]?.searchData)
          setLoading(false)
        })
      }
    } catch (error) {
      console.error('Error parsing userData:', error)
      setLoading(false)
    }
  }, [searchId])

  useRemoveBodyBorder()
  if (userDataObj?.search_completion_status === 'Completed Search') {
    showToast('Current search is completed', 'success')
    router.push('/companieslite/currentsearch')
  }
  return (
    <div>
      <Head>
        <title>Actualized | Shortlisted</title>
      </Head>
      <Gatekeeper>{userDataObj && <CFO userData={userDataObj} />}</Gatekeeper>
      {loading && <ModalOverlay />}
    </div>
  )
}

export default RolesPage
