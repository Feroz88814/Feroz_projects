// pages/onboarding/role/[role].tsx
import React from 'react'
import { useRouter } from 'next/router'
import CFO from '../../../../Companydashboard/dashboard/Csuit/CFO'

import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'

const RolesPage = () => {
  const router = useRouter()
  const { croles, userData } = router.query
  console.log(croles)
  //removing border
  let userDataObj: any = null;

  React.useEffect(() => {
    if (userData) {
      try {
        const userDataString = Array.isArray(userData) ? userData.join(',') : userData.toString();
        userDataObj = JSON.parse(userDataString);
        localStorage.setItem('userDataObj', JSON.stringify(userDataObj));
      } catch (error) {
        console.error("Error parsing userData:", error);
      }
    } else {
      const storedUserDataObj = localStorage.getItem('userDataObj');
      if (storedUserDataObj) {
        userDataObj = JSON.parse(storedUserDataObj);
      }
    }
  }, [userData]);
  useRemoveBodyBorder()
  console.log(userDataObj, "daaa")

  return <div><CFO /></div>
}

export default RolesPage
