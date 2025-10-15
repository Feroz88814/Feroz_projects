import React, { ReactNode, useEffect, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
import CustomTabs from '../../Components/DashboardLayout/Common/customTabs'
// import ModalOverlay from '../../Onboarding/Common/screenOverlay'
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
import { useDispatch, useSelector } from 'react-redux'
import { RootState } from '../../stores/slices/configureStore'
import { getLoggedInUser } from '../../pages/api/dashboard'
import {
  makePayment,
  createSalaryComparison,
} from '../../pages/api/salaryComparison'
import { clearSalary } from '../../stores/slices/salarySlice'

interface SalaryComponent {
  value: number
  sec_data: number | null
}

interface SalaryData {
  role: string
  total_comp: number
  base_salary: SalaryComponent
  cash_bonus: SalaryComponent
  stock_grant: SalaryComponent
  compare_companies: string[]
}

interface SalaryPayload {
  entity_type: string
  current_salary: SalaryData
  expected_salary: SalaryData | null
}

const MainForm: React.FC = () => {
  useRemoveBodyBorder()
  const router = useRouter()
  const dispatch = useDispatch()
  const { data } = Datafetch('c-level-leader')

  const roles = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const jobrole = { options: { roles } }

  const { userLoggedIn } = React.useContext(CommonContext)
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false)
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false)
  const [confirmMessage, setConfirmMessage] = useState<ReactNode>('')
  const [paymentStatus, setPaymentStatus] = useState<
    'idle' | 'processing' | 'success' | 'error'
  >('idle')
  const [curCompany, setCurCompany] = useState<any>(null)
  // const [loading, setLoading] = useState(false)
  const [activeTab, setActiveTab] = useState(0)
  const [userTemp, setUserTemp] = useState<string | null>(null)

  const [hasSeenExpectedSalaryPrompt, setHasSeenExpectedSalaryPrompt] =
    useState(false)

  const currentSalaryData = useSelector(
    (state: RootState) => state.salary.currentSalary,
  )
  const expectedSalaryData = useSelector(
    (state: RootState) => state.salary.expectedSalary,
  )

  // Fetch user / temp id
  useEffect(() => {
    const loggedInUser: any = getLoggedInUser()
    if (loggedInUser) {
      const userDetails: any = localStorage.getItem('userDetails')
      console.log(userDetails)

      getUserdetails()
        .then((res: any) => {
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
      const fetchTempUser = async () => {
        const tempToken = await getUserTempToken()
        setUserTemp(tempToken?.data?.data?.[0].user_temp_id)
      }
      fetchTempUser()
    }
  }, [userLoggedIn])

  useEffect(() => {
    if (paymentStatus === 'success') {
      dispatch(clearSalary())
      setActiveTab(0)

      if (!userLoggedIn) {
        const timer = setTimeout(() => {
          router.push('/salarycomparison/rolebenchmarked')
        }, 2000)
        return () => clearTimeout(timer)
      } else {
        router.push('/executive-dashboard/rolebenchmarked')
      }
    }
  }, [paymentStatus, userLoggedIn, router, dispatch])

  const [userType, setUserType] = React.useState<any>(null)
  React.useEffect(() => {
    const type = localStorage.getItem('pathName')
    setUserType(type || 'executives')
  }, [])

  const prepareSalaryData = (): SalaryPayload => {
    const safeParseInt = (value: any): number =>
      typeof value === 'string'
        ? parseInt(value) || 0
        : typeof value === 'number'
          ? value
          : 0

    const salaryPayload: SalaryPayload = {
      entity_type: userType && !userLoggedIn ? userType : 'executives',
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
        total_comp: currentSalaryData?.totalSalary || 0,
        compare_companies: currentSalaryData?.selectedCompanies || [],
      },
      expected_salary: null,
    }

    if (
      expectedSalaryData?.role &&
      expectedSalaryData?.base_salary &&
      expectedSalaryData?.cash_bonus &&
      expectedSalaryData?.stock_grant &&
      expectedSalaryData?.selectedCompanies?.length >= 6
    ) {
      salaryPayload.expected_salary = {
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
        total_comp: expectedSalaryData?.totalSalary || 0,
        compare_companies: expectedSalaryData.selectedCompanies || [],
      }
    }

    return salaryPayload
  }

  const handleMakePayment = () => {
    if (!isCurrentSalaryValid) {
      setActiveTab(0)
      return
    }
    if (expectedSalaryData && !isExpectedSalaryValid) {
      setActiveTab(1)
      return
    }
    if (!expectedSalaryData && !hasSeenExpectedSalaryPrompt) {
      setConfirmMessage(
        <span>
          You have not filled the <strong>‘Expected Salary’</strong> fields.
          <br />
          Please fill the details before you continue to payment. 
        </span>,
      )
      setConfirmModalOpen(true)
      return
    }
    if (!expectedSalaryData && hasSeenExpectedSalaryPrompt) {
      // User has seen the prompt but still hasn't filled expected salary
      setActiveTab(1)
      return
    }
    setPaymentModalOpen(true)
    setPaymentStatus('idle')
  }

  const handlePaymentConfirm = async (paymentFormData: any) => {
    console.log('Processing payment with secure token:', {
      paymentToken: paymentFormData.paymentToken ? '***' : 'missing',
      method: paymentFormData.method,
      savePayment: paymentFormData.savePayment,
    })

    setPaymentStatus('processing')
    try {
      const salaryData = prepareSalaryData()
      const createResponse = await createSalaryComparison(
        salaryData,
        userTemp,
        userLoggedIn,
        userType,
      )

      const salaryCompId = createResponse?.data?._id
      if (salaryCompId) {
        localStorage.setItem('salaryCompId', salaryCompId)
      }

      // SECURE: Only send tokenized data to your API
      const paymentData = preparePaymentData(paymentFormData, salaryCompId)

      console.log('Sending secure payment data to API:', {
        sal_id: paymentData.sal_id ? '***' : 'missing',
        payment_token: paymentData.payment_token ? '***' : 'missing',
        amount: paymentData.amount,
      })

      await makePayment(paymentData, userTemp, userLoggedIn)

      setPaymentStatus('success')
    } catch (error) {
      console.error('Payment process failed:', error)
      setPaymentStatus('error')
    }
  }

  // const preparePaymentData = (formData: any, salaryCompId: string | null) => ({
  //   sal_id: salaryCompId,
  //   card_type: 'debit',
  //   amount: 10.0,
  //   card_number: formData.cardNumber ,
  //   name_on_card: formData.cardName,
  //   expiration_date: formData.expiry
  //     ? formData.expiry.replace('/', '-')
  //     : '2026-12',
  //   cvv: formData.cvc || '123',
  //   save_payment_details:formData.saveCard,
  // })
  const preparePaymentData = (formData: any, salaryCompId: string | null) => ({
    sal_id: salaryCompId,
    payment_token: formData.paymentToken, // Only token, no card numbers
    save_payment_details: formData.savePayment,
    payment_method: formData.method,
    amount: 10.0,
    last_four: formData.lastFour,
    card_type: formData.cardType,
    name_on_card: formData.cardName,
  })
  const handlePaymentClose = () => {
    if (paymentStatus !== 'processing') {
      setPaymentModalOpen(false)
      setPaymentStatus('idle')
    }
  }

  const isCurrentSalaryValid =
    currentSalaryData?.base_salary &&
    currentSalaryData?.cash_bonus &&
    currentSalaryData?.stock_grant &&
    currentSalaryData?.role &&
    currentSalaryData?.selectedCompanies?.length >= 6

  const isExpectedSalaryValid =
    expectedSalaryData?.base_salary &&
    expectedSalaryData?.cash_bonus &&
    expectedSalaryData?.stock_grant &&
    expectedSalaryData?.role &&
    expectedSalaryData?.selectedCompanies?.length >= 6

  // FIXED: Proper disable logic
  const disablePayment = userLoggedIn
    ? !isCurrentSalaryValid || !isExpectedSalaryValid
    : !isCurrentSalaryValid ||
      (!!expectedSalaryData && !isExpectedSalaryValid) ||
      (!expectedSalaryData && hasSeenExpectedSalaryPrompt)

  const tabsData = [
    { title: 'Current Salary', key: 'Current' },
    {
      title: userType === 'executives' ? 'Expected Salary' : 'Targeted Salary',
      key: 'Expected',
    },
  ]

  const TabContentComponent =
    activeTab === 0
      ? () => <CurrentSalary data={jobrole} curCompany={curCompany} />
      : () => (
          <ExpectedSalary
            data={jobrole}
            curCompany={curCompany}
            currentSalaryData={currentSalaryData}
          />
        )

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
                onTabSelect={setActiveTab}
                layout="navLink"
                selectedTab={activeTab}
              />
            </Card>

            {TabContentComponent && <TabContentComponent />}
          </Tab.Container>
        </div>

        {/* { <ModalOverlay />} */}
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
          setHasSeenExpectedSalaryPrompt(true) // Mark that user has seen the prompt
          setConfirmModalOpen(false)
        }}
      />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        closeModal={handlePaymentClose}
        onConfirm={handlePaymentConfirm}
        paymentStatus={paymentStatus}
        setPaymentStatus={setPaymentStatus}
        userType={'executives'}
      />
    </>
  )
}

export default MainForm
