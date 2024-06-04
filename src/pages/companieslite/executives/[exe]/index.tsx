import React from 'react'
import CSUIT from '../../../../Companydashboard/dashboard/Csuit'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'
import { useRouter } from 'next/router'

const ExecutivePage = () => {
  const router = useRouter()
  const title = router?.query?.title
  //removing border
  useRemoveBodyBorder()

  return <CSUIT heading={title} />
}

export default ExecutivePage
