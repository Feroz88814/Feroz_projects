import React from 'react'
import CSUIT from '../../../../Companydashboard/dashboard/Csuit'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const ExecutivePage = () => {
  //removing border
  useRemoveBodyBorder()

  return <CSUIT />
}

export default ExecutivePage
