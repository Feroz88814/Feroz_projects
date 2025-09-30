import React, { ReactNode, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import styles from '../Common/Comparison.module.scss'
import CustomTabs from '../../Components/DashboardLayout/Common/customTabs'
import { showToast } from '../../Components/Common/Methods'
import { getUserdetails } from '../../pages/api/onboarding'

import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import Head from 'next/head'
import LinearHeading from '../LinearHeading'
import CurrentSalary from '../CurrentSalary'
import Footer from '../Footer'
import ExpectedSalary from '../ExpectedSalary'
import { CommonContext } from '../../Components/Common/GlobalContext'
import NavbarCustom from '../../Components/DashboardLayout/navbarCustom'
import Datafetch from '../../Onboarding/DataFetching'
import BackIcon from '../../Components/Common/BackIcon'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Components/DashboardLayout/Common/Title'
import PaymentModal from '../PaymentModal'
import ConfirmationModal from './ConfirmationModal'

const MainForm: React.FC = () => {
  const router = useRouter()
  useRemoveBodyBorder()
  const { data } = Datafetch('c-suite-executive')
  const roles = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const jobrole = {
    options: {
      roles: roles,
    },
  }
  const [users, SetUsers] = React.useState<any>()
  const { userLoggedIn } = React.useContext(CommonContext)
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false)
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false)
  const [confirmMessage, setConfirmMessage] = useState<string>('')
  const [currentFormValues, setCurrentFormValues] = useState(null)
  const [expectedFormValues, setExpectedFormValues] = useState(null)
  const [currentSalaryData, setCurrentSalaryData] = useState<any>(null)
  const [expectedSalaryData, setExpectedSalaryData] = useState<any>(null)
  const tabsData = [
    {
      title: 'Current Salary',
      key: 'Current',
    },
    {
      title: 'Expected Salary',
      key: 'Expected',
    },
  ]

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }

  React.useEffect(() => {
    getUserdetails().then((res: any) => {
      SetUsers(res?.data?.data?.[0])
    })
  }, [])
  // separate company states
  const [currentCompanies, setCurrentCompanies] = useState<string[]>([])
  const [expectedCompanies, setExpectedCompanies] = useState<string[]>([])

  const [curCompany, setCurCompany] = useState<any>({})
  const [loading, setLoading] = useState(false)
  const [curStatusChanged, setCurStatusChanged] = useState(false)
  const [selectedCompanies, setSelectedCompanies] = useState<string[]>([])

  const Tab1Content = () => (
    <CurrentSalary
      data={jobrole}
      curCompany={curCompany}
      setCurStatusChanged={setCurStatusChanged}
      selectedCompanies={currentCompanies}
      setSelectedCompanies={setCurrentCompanies}
      onFormChange={setCurrentSalaryData}
      savedData={currentFormValues}
      setCurrentFormValues={setCurrentFormValues}
    />
  )
  const Tab2Content = () => (
    <ExpectedSalary
      data={jobrole}
      curCompany={curCompany}
      selectedCompanies={expectedCompanies}
      setSelectedCompanies={setExpectedCompanies}
      onFormChange={setExpectedSalaryData}
      savedData={expectedFormValues}
      setExpectedFormValues={setExpectedFormValues}
    />
  )

  const tabComponents = [Tab1Content, Tab2Content]
  const [activeTab, setActiveTab] = useState(0)
  const TabContentComponent = tabComponents[activeTab]

  //   React.useEffect(() => {
  //     setLoading(true)
  //     getProfileDetails()
  //       .then((res) => {
  //         setSavedData(res?.data?.data[0])
  //         setCurCompany(res?.data?.data[0]?.userAnswers[0])
  //         setLoading(false)
  //       })
  //       .catch((err) => {
  //         !err.response ? showToast('Networ Error') : showToast(err.message)
  //       })
  //     //.finally(() => setLoading(false))
  //   }, [curStatusChanged])
  const handlePrevStep = () => {
    router.push('/executive-dashboard/dashboard')
  }

  // const handleMakePayment = async () => {
  //   // 👉 Existing users: always require both forms filled
  //   if (userLoggedIn) {
  //     if (!currentSalaryData || !expectedSalaryData) {
  //       // redirect user to missing tab
  //       if (!currentSalaryData) setActiveTab(0);
  //       else if (!expectedSalaryData) setActiveTab(1);
  //       return;
  //     }
  //     setPaymentModalOpen(true);
  //     return;
  //   }

  //   // 👉 New users: only Current Salary mandatory
  //   let currentValid = false;

  //   // Validate Current Salary
  //   if (currentSalaryRef.current) {
  //     await currentSalaryRef.current.submitForm();
  //     if (currentSalaryRef.current.isValid) {
  //       currentValid = true;
  //     }
  //   }

  //   if (!currentValid) {
  //     // Current Salary invalid → show form validation errors
  //     setActiveTab(0);
  //     return;
  //   }

  //   // Current Salary is valid, now check Expected Salary
  //   if (!expectedSalaryData) {
  //     setConfirmMessage(
  //       "You have not filled the Expected Salary details. Do you want to continue without filling it?"
  //     );
  //     setConfirmModalOpen(true);
  //     return;
  //   }

  //   // Both are valid (or user already filled Expected Salary)
  //   setPaymentModalOpen(true);
  // };
  console.log('--163--', currentSalaryData)
  // ---- Conditions ----
  const isCurrentSalaryValid =
    currentSalaryData?.base_salary &&
    currentSalaryData?.cash_bonus &&
    currentSalaryData?.stock_grant &&
    currentSalaryData?.role &&
    currentSalaryData?.selectedCompanies?.length >= 2

  const isExpectedSalaryValid =
    expectedSalaryData?.base_salary &&
    expectedSalaryData?.cash_bonus &&
    expectedSalaryData?.stock_grant &&
    expectedSalaryData?.role &&
    expectedSalaryData?.selectedCompanies?.length >= 2

  console.log('--177--', isCurrentSalaryValid)
  console.log('--178--', isExpectedSalaryValid)
  // Disable logic
const disablePayment = userLoggedIn
  ? !isCurrentSalaryValid || !isExpectedSalaryValid
  : !isCurrentSalaryValid || (!!expectedSalaryData && !isExpectedSalaryValid)


const handleMakePayment = async () => {
  if (userLoggedIn) {
    // existing user: both required
    if (!isCurrentSalaryValid) {
      setActiveTab(0)
      showToast('Please complete your Current Salary details')
      return
    }
    if (!isExpectedSalaryValid) {
      setActiveTab(1)
      showToast('Please complete your Expected Salary details')
      return
    }
    setPaymentModalOpen(true)
    return
  }


  if (!isCurrentSalaryValid) {
    setActiveTab(0)
    showToast('Please complete your Current Salary details')
    return
  }


  if (expectedSalaryData && !isExpectedSalaryValid) {
    setActiveTab(1)
    showToast(
      'Please complete all Expected Salary fields (including selecting companies)',
    )
    return
  }

  // if Expected is not filled → ask confirmation
  if (!expectedSalaryData) {
    setConfirmMessage(
      'You have not filled the Expected Salary details. Do you want to continue without filling it?',
    )
    setConfirmModalOpen(true)
    return
  }

  // fully valid
  setPaymentModalOpen(true)
}

  return (
    <>
      <div className={`${styles.main_layout}`}>
        <Head>
          <title>Actualized | Salary Comparison</title>
        </Head>

        <div className={`${styles.inner_layout}`}>
          {!userLoggedIn ? (
            <LinearHeading
              heading={'Three Steps to Instant, Up-to-Date Salary Comparison'}
              subText={
                'Enter Salary Details → Select Companies → Make Payment → Get Results'
              }
            />
          ) : (
            <HeadingComponent
              title="Personalized Salary Comparison"
              backButton={true}
            />
          )}
          <Tab.Container id="myaccount" defaultActiveKey="0">
            <Card
              className={`p-4 pb-0 mt-4 rounded-0 border-0 ${styles.sticky_card}`}
            >
              <CustomTabs
                tabsData={tabsData}
                onTabSelect={handleTabSelect}
                layout="navLink"
                selectedTab={activeTab}
              />
            </Card>
            {TabContentComponent && <TabContentComponent />}
          </Tab.Container>
        </div>
        {loading && <ModalOverlay />}
      </div>
      <Footer
        selectedCount={
          activeTab === 0 ? currentCompanies.length : expectedCompanies.length
        }
        totalCount={10}
        onMakePayment={handleMakePayment}
        disabled={disablePayment}
      />
      <ConfirmationModal
        isOpen={isConfirmModalOpen}
        message={confirmMessage}
        onClose={() => setConfirmModalOpen(false)}
        onContinue={() => {
          // user chose to continue without Expected Salary
          setConfirmModalOpen(false)
          setPaymentModalOpen(true)
        }}
        onRedirect={() => {
          // user chose "Okay Got It"
          setConfirmModalOpen(false)
          setActiveTab(1) // Switch to Expected Salary
        }}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        closeModal={() => setPaymentModalOpen(false)}
        onConfirm={() => {
          console.log('Payment Confirmed')
          setPaymentModalOpen(false)
        }}
      />
    </>
  )
}

export default MainForm
