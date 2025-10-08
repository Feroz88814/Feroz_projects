import React, { ReactNode, useEffect, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
import CustomTabs from '../../Components/DashboardLayout/Common/customTabs'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import Head from 'next/head'
import LinearHeading from '../../Salarycomparison/LinearHeading'
import CurrentSalary from '../../Salarycomparison/CurrentSalary'
import Footer from '../../Salarycomparison/Footer'
import ExpectedSalary from '../../Salarycomparison/ExpectedSalary'
import { CommonContext } from '../../Components/Common/GlobalContext'
import Datafetch from '../../Onboarding/DataFetching'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Components/DashboardLayout/Common/Title'
import PaymentModal from '../../Salarycomparison/PaymentModal'
import ConfirmationModal from '../../Salarycomparison/Mainform/ConfirmationModal'
import { getUserdetails } from '../../pages/api/onboarding'
import { useSelector } from 'react-redux'
import { RootState } from '../../stores/slices/configureStore'

const MainForm: React.FC = () => {
  useRemoveBodyBorder()
  const router = useRouter()
  const { data } = Datafetch('c-suite-executive')
  const roles = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const jobrole = {
    options: { roles },
  }

  const { userLoggedIn } = React.useContext(CommonContext)
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false)
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false)
  const [confirmMessage, setConfirmMessage] = useState<ReactNode>('')
  const [paymentStatus, setPaymentStatus] = useState<'idle' | 'processing' | 'success'>('idle')

  const [curCompany, setCurCompany] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState(0)

  const currentSalaryData = useSelector(
    (state: RootState) => state.salary.currentSalary,
  )
  const expectedSalaryData = useSelector(
    (state: RootState) => state.salary.expectedSalary,
  )

  useEffect(() => {
    if (userLoggedIn) {
      getUserdetails()
        .then((res: any) => {
          console.log("--res--", res)
          const userData = res?.data?.data?.[0]
          if (userData) {
            setCurCompany({
              role: userData.user_role,
              base_salary: userData.annual_base_salary,
              cash_bonus: userData.cash_bonus,
              stock_grant: userData.stock_grant,
            })
          }
        })
        .catch((err) => console.error('Error fetching user details:', err))
    }
  }, [userLoggedIn])

  // Handle payment success and redirect
  useEffect(() => {
    if (paymentStatus === 'success') {
      const timer = setTimeout(() => {
        // Here you can send salary data to database before redirecting
        sendSalaryDataToDatabase()
        router.push('/executive-dashboard/dashboard')
      }, 1500)
      
      return () => clearTimeout(timer)
    }
  }, [paymentStatus, router])

  // Simulate API call to send salary data to database
  const sendSalaryDataToDatabase = async () => {
    try {
      // Prepare data to send to database
      const salaryData = {
        currentSalary: currentSalaryData,
        expectedSalary: expectedSalaryData,
        paymentStatus: 'completed',
        timestamp: new Date().toISOString()
      }
      
      console.log('Sending salary data to database:', salaryData)
      
      // TODO: Replace with actual API call when ready
      // await api.submitSalaryComparison(salaryData)
      
      // For now, just log the data
      console.log('Salary data would be sent to database:', salaryData)
      
    } catch (error) {
      console.error('Error sending salary data to database:', error)
    }
  }

  const tabsData = [
    { title: 'Current Salary', key: 'Current' },
    { title: 'Expected Salary', key: 'Expected' },
  ]

  const Tab1Content = () => (
    <CurrentSalary data={jobrole} curCompany={curCompany} />
  )
  const Tab2Content = () => (
    <ExpectedSalary data={jobrole} curCompany={curCompany} />
  )

  const tabComponents = [Tab1Content, Tab2Content]
  const TabContentComponent = tabComponents[activeTab]

  const handleTabSelect = (index: number) => setActiveTab(index)

  const handlePrevStep = () => router.push('/executive-dashboard/dashboard')

  // ✅ Validation using Redux for Current Salary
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

  const disablePayment = userLoggedIn
    ? !isCurrentSalaryValid || !isExpectedSalaryValid
    : !isCurrentSalaryValid || (!!expectedSalaryData && !isExpectedSalaryValid)

  const handleMakePayment = () => {
    if (!isCurrentSalaryValid) {
      setActiveTab(0)
      return
    }
    else if (expectedSalaryData && !isExpectedSalaryValid) {
      setActiveTab(1)
      return
    }
    else if (!expectedSalaryData) {
      setConfirmMessage(
        <span>
          You have not filled the <strong>Expected Salary</strong> fields.
          <br />
          Please fill the details before you continue to payment.
        </span>,
      )
      setConfirmModalOpen(true)
      return
    }
    
    // All validations passed, open payment modal
    setPaymentModalOpen(true)
    setPaymentStatus('idle')
  }

  const handlePaymentConfirm = async (paymentData: any) => {
    console.log('Payment data received:', paymentData)
    console.log('Current salary data:', currentSalaryData)
    console.log('Expected salary data:', expectedSalaryData)
    
    // Set processing state
    setPaymentStatus('processing')
    
    try {
      // Simulate API call for payment processing (3 seconds)
      await new Promise(resolve => setTimeout(resolve, 3000))
      
      // Simulate successful payment
      setPaymentStatus('success')
      
      // The useEffect above will handle sending data to DB and redirect
      
    } catch (error) {
      console.error('Payment failed:', error)
      setPaymentStatus('idle')
      // Handle payment failure - show error message, etc.
    }
  }

  const handlePaymentClose = () => {
    if (paymentStatus === 'processing') {
      // Don't allow closing during processing
      return
    }
    setPaymentModalOpen(false)
    setPaymentStatus('idle')
  }

  console.log('--Expected Salary Valid--', isExpectedSalaryValid)
  console.log('--Current Salary Data--', currentSalaryData)
  console.log('--Expected Salary Data--', expectedSalaryData)
  
  return (
    <>
      <div className={`${styles.main_layout}`}>
        <Head>
          <title>Actualized | Salary Comparison</title>
        </Head>

        <div className={`${styles.inner_layout}`}>
          {!userLoggedIn ? (
            <LinearHeading
              heading="Three Steps to Instant, Up-to-Date Salary Comparison"
              subText="Enter Salary Details → Select Companies → Make Payment → Get Results"
            />
          ) : (
            <HeadingComponent title="Personalized Salary Comparison" backButton />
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
          activeTab === 0
            ? currentSalaryData?.selectedCompanies?.length || 0
            : expectedSalaryData?.selectedCompanies?.length || 0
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
          setConfirmModalOpen(false)
          setPaymentModalOpen(true)
        }}
        onRedirect={() => {
          setActiveTab(1)
          setConfirmModalOpen(false)
        }}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        closeModal={handlePaymentClose}
        onConfirm={handlePaymentConfirm}
        paymentStatus={paymentStatus}
      />
    </>
  )
}

export default MainForm