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
import { getUserdetails, getUserTempToken } from '../../pages/api/onboarding'
import { useSelector } from 'react-redux'
import { RootState } from '../../stores/slices/configureStore'
import { getLoggedInUser } from '../../pages/api/dashboard'
import {
  makePayment,
  createSalaryComparison,
} from '../../pages/api/salaryComparison'
import { base_url_app } from '../../pages/api/base'
interface SalaryComponent {
  value: number;
  sec_data: null;
}

interface SalaryData {
  role: string;
  base_salary: SalaryComponent;
  cash_bonus: SalaryComponent;
  stock_grant: SalaryComponent;
  compare_companies: string[];
}

interface SalaryPayload {
  entity_type: string;
  total_comp: number;
  current_salary: SalaryData;
  expected_salary: SalaryData | null;
}
const MainForm: React.FC = () => {
    console.log("--url--",base_url_app)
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
  const [paymentStatus, setPaymentStatus] = useState<
    'idle' | 'processing' | 'success'
  >('idle')

  const [curCompany, setCurCompany] = useState<any>(null)
  const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const [userTemp, setUserTemp] = useState<string | null>(null)
  const [user, setUser] = useState<any>(null)

  const currentSalaryData = useSelector(
    (state: RootState) => state.salary.currentSalary,
  )
  const expectedSalaryData = useSelector(
    (state: RootState) => state.salary.expectedSalary,
  )

  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userDetails: any = localStorage.getItem('userDetails')
      console.log('--206--', userDetails)
      setUser(JSON.parse(userDetails))

      // Fetch user details for logged in users
      getUserdetails()
        .then((res: any) => {
          console.log('--res--', res)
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
    } else {
      const fetchData = async () => {
        const tempToken = await getUserTempToken()
        console.log('--token--', tempToken)
        setUserTemp(tempToken?.data?.data?.[0].user_temp_id)
      }
      fetchData()
    }
  }, [userLoggedIn])

  // Handle payment success and redirect
  useEffect(() => {
    if (paymentStatus === 'success') {
      const timer = setTimeout(() => {
        router.push('/salarycomparison/rolebenchmarked')
      }, 2000)

      return () => clearTimeout(timer)
    }
  }, [paymentStatus, router])



const prepareSalaryData = (): SalaryPayload => {
  const safeParseInt = (value: any): number => {
    if (typeof value === 'string') {
      return parseInt(value) || 0
    }
    if (typeof value === 'number') {
      return value
    }
    return 0
  }

  const baseSalaryData: SalaryPayload = {
    entity_type: userLoggedIn ? 'executives' : 'new_user',
    total_comp: currentSalaryData?.totalSalary || 0,
    current_salary: {
      role: currentSalaryData?.role || '',
      base_salary: {
        value: safeParseInt(currentSalaryData?.base_salary),
        sec_data: null,
      },
      cash_bonus: {
        value: safeParseInt(currentSalaryData?.cash_bonus),
        sec_data: null,
      },
      stock_grant: {
        value: safeParseInt(currentSalaryData?.stock_grant),
        sec_data: null,
      },
      compare_companies: currentSalaryData?.selectedCompanies || [],
    },
    expected_salary: null,
  }


  if (
    expectedSalaryData &&
    expectedSalaryData.base_salary &&
    expectedSalaryData.cash_bonus &&
    expectedSalaryData.stock_grant &&
    expectedSalaryData.role &&
    expectedSalaryData.selectedCompanies?.length >= 2
  ) {
    baseSalaryData.expected_salary = {
      role: expectedSalaryData.role,
      base_salary: {
        value: safeParseInt(expectedSalaryData.base_salary),
        sec_data: null,
      },
      cash_bonus: {
        value: safeParseInt(expectedSalaryData.cash_bonus),
        sec_data: null,
      },
      stock_grant: {
        value: safeParseInt(expectedSalaryData.stock_grant),
        sec_data: null,
      },
      compare_companies: expectedSalaryData.selectedCompanies || [],
    }
  }

  return baseSalaryData
}

  // Prepare payment data for API
  const preparePaymentData = (formData: any) => {
    return {
      card_type: 'debit',
      amount: 10.0,
      card_number: formData.cardNumber || '4111111111111111',
      name_on_card: formData.cardName || 'User',
      expiration_date: formData.expiry
        ? formData.expiry.replace('/', '-')
        : '2026-12',
      cvv: formData.cvc || '123',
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
    } else if (expectedSalaryData && !isExpectedSalaryValid) {
      setActiveTab(1)
      return
    } else if (!expectedSalaryData) {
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

  const handlePaymentConfirm = async (paymentFormData: any) => {
    console.log('Payment data received:', paymentFormData)
    console.log('Current salary data:', currentSalaryData)
    console.log('Expected salary data:', expectedSalaryData)
    console.log('User Temp Token:', userTemp) 
    console.log('User Logged In:', userLoggedIn) 
    setPaymentStatus('processing')

    try {
      // Step 1: Prepare and send salary data
      const salaryData = prepareSalaryData()
      console.log('Sending salary data:', salaryData)

      await createSalaryComparison(salaryData, userTemp, userLoggedIn)

      // Step 2: Process payment
      const paymentData = preparePaymentData(paymentFormData)
      console.log('Sending payment data:', paymentData)

      await makePayment(paymentData, userTemp)

      // Step 3: If both APIs succeed, show success
      setPaymentStatus('success')
    } catch (error) {
      console.error('Payment process failed:', error)
      setPaymentStatus('idle')
    }
  }

  const handlePaymentClose = () => {
    if (paymentStatus === 'processing') {
      return
    }
    setPaymentModalOpen(false)
    setPaymentStatus('idle')
  }

  console.log('--Expected Salary Valid--', isExpectedSalaryValid)
  console.log('--Current Salary Data--', currentSalaryData)
  console.log('--Expected Salary Data--', expectedSalaryData)
  console.log('--userTemp--', userTemp)
  console.log('--user--', user)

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
            <HeadingComponent
              title="Personalized Salary Comparison"
              backButton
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
