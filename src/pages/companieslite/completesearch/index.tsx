// pages/onboarding/role/[role].tsx
import React from 'react'
import Complete from '../../../Companydashboard/CompleteSearch'
import DashboardLayout from '../../../Companydashboard'

const CompleteSearch = () => {
//   const router = useRouter()
//   const { exe } = router.query

//   //removing border 
//   useRemoveBodyBorder()

//   const renderCompleteSearch = () => {
//     switch (exe) {
//       case 'CompleteSearch':
//         return <h1>sdfsdf</h1>

//       default:
//         return <Complete></Complete>
//     }
//   }

  return  <DashboardLayout>
    <Complete />
    </DashboardLayout>
}

export default CompleteSearch
