import React from 'react'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import { useRouter } from 'next/router'

import NavbarCustom from '../../Components/DashboardLayout/navbarCustom'
import LinearHeading from '../../Salarycomparison/LinearHeading'
import MainHeader from '../../Salarycomparison/mainheader'
import MainForm from '../../Salarycomparison/Mainform'
import Footer from '../../Salarycomparison/Footer'


interface FeedbackPage {
  id: number
  value: string
  label: string
  className?: string
}

const SalaryComparison = () => {

    
  return (
    <>
      <MainHeader />

      <MainForm />
    </>
  )
}

export default SalaryComparison
