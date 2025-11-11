import React, { useState, useCallback, useEffect, ReactNode } from 'react'
import { Card, Tab } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Components/Common/Methods'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
import CustomTabs from '../../Components/DashboardLayout/Common/customTabs'
import Head from 'next/head'
import LinearHeading from '../../Salarycomparison/LinearHeading'
import CurrentSalary from '../../Salarycomparison/CurrentSalary'
import Footer from '../../Salarycomparison/Footer'
import ExpectedSalary from '../../Salarycomparison/ExpectedSalary'
import { CommonContext } from '../../Components/Common/GlobalContext'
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
import {
  clearSalary,
  setCurrentSalary,
  setExpectedSalary,
} from '../../stores/slices/salarySlice'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'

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

interface MainFormProps {
  data?: any
  dataLoading?: boolean
}

const MainForm: React.FC<MainFormProps> = ({ data, dataLoading }) => {
  useRemoveBodyBorder()
  const router = useRouter()
  const dispatch = useDispatch()
  const jobrole = data || { options: { roles: [] } }

  const [userDetailsLoading, setUserDetailsLoading] = useState(false)
  const { userLoggedIn } = React.useContext(CommonContext)
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false)
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false)
  const [confirmMessage, setConfirmMessage] = useState<ReactNode>('')
  const [paymentStatus, setPaymentStatus] = useState<
    'idle' | 'processing' | 'success' | 'error'
  >('idle')
  const [curCompany, setCurCompany] = useState<any>(null)
  const [activeTab, setActiveTab] = useState(0)
  const [userTemp, setUserTemp] = useState<string | null>(null)

  // SEPARATE STATES for companies in each tab
  const [currentSalaryCompanies, setCurrentSalaryCompanies] = useState<
    string[]
  >([])
  const [expectedSalaryCompanies, setExpectedSalaryCompanies] = useState<
    string[]
  >([])
  const [isCompaniesAutoPopulated, setIsCompaniesAutoPopulated] = useState(true)
  const [hasUserEnteredData, setHasUserEnteredData] = useState(false)
  const [
    hasUserModifiedExpectedCompanies,
    setHasUserModifiedExpectedCompanies,
  ] = useState(false)
  const [hasUserModifiedExpectedRole, setHasUserModifiedExpectedRole] =
    useState(false)

  const [hasSeenExpectedSalaryPrompt, setHasSeenExpectedSalaryPrompt] =
    useState(false)

  const currentSalaryData = useSelector(
    (state: RootState) => state.salary.currentSalary,
  )
  const expectedSalaryData = useSelector(
    (state: RootState) => state.salary.expectedSalary,
  )
  const userEmail = useSelector((state: RootState) => state.salary.userEmail)
  const { cardDetails } = useSelector((state: RootState) => state.salary)

  const clearUserEnteredData = useCallback(() => {
    console.log('Clearing user-entered data...')

    // Store pre-filled data from current company (if exists)
    const preFilledData = curCompany
      ? {
          role: curCompany.role,
          base_salary: curCompany.base_salary,
          cash_bonus: curCompany.cash_bonus,
          stock_grant: curCompany.stock_grant,
        }
      : null

    // Clear all salary data from Redux
    dispatch(clearSalary())

    // Reset local states
    setCurrentSalaryCompanies([])
    setExpectedSalaryCompanies([])
    setHasUserModifiedExpectedCompanies(false)
    setHasUserModifiedExpectedRole(false)
    setHasSeenExpectedSalaryPrompt(false)
    setHasUserEnteredData(false)
    setIsCompaniesAutoPopulated(true)

    if (preFilledData && userLoggedIn) {
      console.log('Restoring pre-filled data for existing user:', preFilledData)
      setTimeout(() => {
        dispatch(
          setCurrentSalary({
            companySearch: '',
            base_salary:
              preFilledData.base_salary && preFilledData.base_salary !== 0
                ? preFilledData.base_salary.toString()
                : '',
            cash_bonus:
              preFilledData.cash_bonus && preFilledData.cash_bonus !== 0
                ? preFilledData.cash_bonus.toString()
                : '',
            stock_grant:
              preFilledData.stock_grant && preFilledData.stock_grant !== 0
                ? preFilledData.stock_grant.toString()
                : '',
            role: preFilledData.role || '',
            totalSalary: 0,
            selectedCompanies: [],
          }),
        )
      }, 100)
    }
  }, [dispatch, curCompany, userLoggedIn])

  useEffect(() => {
    const handleRouteChange = () => {
      if (hasUserEnteredData) {
        console.log('Route changing - clearing user-entered data')
        clearUserEnteredData()
      }
    }

    router.events.on('routeChangeStart', handleRouteChange)

    return () => {
      router.events.off('routeChangeStart', handleRouteChange)
    }
  }, [router, hasUserEnteredData, clearUserEnteredData])

  // Clear data when component unmounts (user navigates away)
  useEffect(() => {
    return () => {
      if (hasUserEnteredData) {
        console.log('Component unmounting - clearing user-entered data')
        clearUserEnteredData()
      }
    }
  }, [hasUserEnteredData, clearUserEnteredData])

  // Handle companies change for CURRENT salary - ALWAYS update expected salary if not manually modified
  const handleCurrentSalaryCompaniesChange = useCallback(
    (companies: string[]) => {
      console.log('Current Salary Companies changed:', companies)
      setCurrentSalaryCompanies(companies)
      setHasUserEnteredData(true)
      // ALWAYS auto-update expected salary companies if they haven't been manually modified
      if (!hasUserModifiedExpectedCompanies) {
        console.log(
          'Auto-updating Expected Salary companies from Current Salary changes',
        )
        setExpectedSalaryCompanies(companies)
        setIsCompaniesAutoPopulated(true)

        // Update Redux for expected salary
        if (expectedSalaryData) {
          const updatedExpectedSalary = {
            ...expectedSalaryData,
            selectedCompanies: companies,
          }
          dispatch(setExpectedSalary(updatedExpectedSalary))
        }
      }

      // Update Redux for current salary
      if (currentSalaryData) {
        const updatedCurrentSalary = {
          ...currentSalaryData,
          selectedCompanies: companies,
        }
        dispatch(setCurrentSalary(updatedCurrentSalary))
      }
    },
    [
      currentSalaryData,
      expectedSalaryData,
      dispatch,
      hasUserModifiedExpectedCompanies,
    ],
  )

  useEffect(() => {
    const hasCurrentData =
      currentSalaryData &&
      (currentSalaryData.base_salary ||
        currentSalaryData.cash_bonus ||
        currentSalaryData.stock_grant ||
        currentSalaryData.role ||
        currentSalaryCompanies.length > 0)

    const hasExpectedData =
      expectedSalaryData &&
      (expectedSalaryData.base_salary ||
        expectedSalaryData.cash_bonus ||
        expectedSalaryData.stock_grant ||
        expectedSalaryData.role ||
        (expectedSalaryCompanies.length > 0 &&
          hasUserModifiedExpectedCompanies))

    setHasUserEnteredData(!!(hasCurrentData || hasExpectedData))
  }, [
    currentSalaryData,
    expectedSalaryData,
    currentSalaryCompanies,
    expectedSalaryCompanies,
    hasUserModifiedExpectedCompanies,
  ])
  // Handle companies change for EXPECTED salary
  const handleExpectedSalaryCompaniesChange = useCallback(
    (companies: string[]) => {
      console.log('Expected Salary Companies changed:', companies)
      setExpectedSalaryCompanies(companies)
      setHasUserEnteredData(true)
      // Mark that user has manually modified expected companies
      if (!hasUserModifiedExpectedCompanies) {
        console.log(
          'User manually modified Expected Salary companies - disabling auto-population',
        )
        setHasUserModifiedExpectedCompanies(true)
        setIsCompaniesAutoPopulated(false)
      }

      // Update Redux for expected salary
      if (expectedSalaryData) {
        const updatedExpectedSalary = {
          ...expectedSalaryData,
          selectedCompanies: companies,
        }
        dispatch(setExpectedSalary(updatedExpectedSalary))
      }
    },
    [expectedSalaryData, dispatch, hasUserModifiedExpectedCompanies],
  )

  // Sync role from current salary to expected salary when current salary role changes
  useEffect(() => {
    if (
      currentSalaryData?.role &&
      currentSalaryData.role !== expectedSalaryData?.role &&
      !hasUserModifiedExpectedRole
    ) {
      console.log(
        'Auto-updating Expected Salary role from Current Salary:',
        currentSalaryData.role,
      )

      // Update Redux for expected salary with new role
      if (expectedSalaryData) {
        const updatedExpectedSalary = {
          ...expectedSalaryData,
          role: currentSalaryData.role,
        }
        dispatch(setExpectedSalary(updatedExpectedSalary))
      }
    }
  }, [
    currentSalaryData?.role,
    expectedSalaryData,
    dispatch,
    hasUserModifiedExpectedRole,
  ])

  // Auto-populate expected salary companies from current salary when switching to expected salary tab
  useEffect(() => {
    if (
      activeTab === 1 &&
      currentSalaryCompanies.length > 0 &&
      expectedSalaryCompanies.length === 0 &&
      !hasUserModifiedExpectedCompanies
    ) {
      console.log(
        'Auto-populating companies from Current Salary to Expected Salary (tab switch)',
      )
      setExpectedSalaryCompanies([...currentSalaryCompanies])
      setIsCompaniesAutoPopulated(true)

      // Also update Redux for expected salary
      if (expectedSalaryData) {
        const updatedExpectedSalary = {
          ...expectedSalaryData,
          selectedCompanies: [...currentSalaryCompanies],
        }
        dispatch(setExpectedSalary(updatedExpectedSalary))
      }
    }
  }, [
    activeTab,
    currentSalaryCompanies,
    expectedSalaryCompanies,
    hasUserModifiedExpectedCompanies,
    expectedSalaryData,
    dispatch,
  ])

  useEffect(() => {
    if (
      currentSalaryData?.selectedCompanies &&
      currentSalaryCompanies.length === 0
    ) {
      setCurrentSalaryCompanies(currentSalaryData.selectedCompanies)
    }
  }, [currentSalaryData?.selectedCompanies, currentSalaryCompanies.length])

  useEffect(() => {
    if (
      expectedSalaryData?.selectedCompanies &&
      expectedSalaryCompanies.length === 0
    ) {
      setExpectedSalaryCompanies(expectedSalaryData.selectedCompanies)
    }
  }, [expectedSalaryData?.selectedCompanies, expectedSalaryCompanies.length])

  // Fetch user / temp id
  useEffect(() => {
    const fetchUserData = async () => {
      const loggedInUser: any = getLoggedInUser()

      if (loggedInUser) {
        setUserDetailsLoading(true)
        try {
          const userDetails: any = localStorage.getItem('userDetails')
          console.log(userDetails)

          const res: any = await getUserdetails()
          const userData = res?.data?.data?.[0]
          if (userData) {
            setCurCompany({
              role: userData.user_role,
              base_salary: userData.annual_base_salary,
              cash_bonus: userData.cash_bonus,
              stock_grant: userData.stock_grant,
            })
          }
        } catch (err) {
          console.error('Error fetching user details:', err)
        } finally {
          setUserDetailsLoading(false)
        }
      } else {
        setUserDetailsLoading(true)
        try {
          const tempToken = await getUserTempToken()
          const tempId = tempToken?.data?.data?.[0].user_temp_id
          setUserTemp(tempId)

          if (tempId) {
            localStorage.setItem('userTempId', tempId)
            console.log('MainForm - Stored userTempId in localStorage:', tempId)
          }
        } catch (err) {
          console.error('Error fetching temp token:', err)
        } finally {
          setUserDetailsLoading(false)
        }
      }
    }

    fetchUserData()
  }, [userLoggedIn])

  const showOverlay = userDetailsLoading || dataLoading

  useEffect(() => {
    if (paymentStatus === 'success') {
      const handlePostPaymentProcess = async () => {
        await new Promise((resolve) => setTimeout(resolve, 3000))
        dispatch(clearSalary())
        setActiveTab(0)
        setCurrentSalaryCompanies([])
        setExpectedSalaryCompanies([])
        setIsCompaniesAutoPopulated(true)
        setHasUserModifiedExpectedCompanies(false)
        setHasUserModifiedExpectedRole(false)
        setHasUserEnteredData(false)
        sessionStorage.setItem('redirectedFromPayment', 'true')
        document.cookie = 'paymentSuccess=true; path=/; max-age=300' // 5 minutes
        if (userEmail) {
          sessionStorage.setItem('userEmailForNotification', userEmail)
        }

        const userType = localStorage.getItem('pathName') || 'executives'
        const isExistingUser = !!userLoggedIn

        if (isExistingUser) {
          router.push('/executive-dashboard/rolebenchmarked')
        } else {
          if (userType === 'companies') {
            router.push('/salarycomparison/rolebenchmarked')
          } else {
            router.push('/salarycomparison/rolebenchmarked')
          }
        }
      }

      handlePostPaymentProcess()
    }
  }, [paymentStatus, userLoggedIn, userEmail, router, dispatch])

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
        compare_companies: currentSalaryCompanies,
      },
      expected_salary: null,
    }

    if (expectedSalaryData && isExpectedSalaryValid) {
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
        compare_companies: expectedSalaryCompanies,
      }
    }

    return salaryPayload
  }
  const scrollTop = useCallback(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [])
  const handleMakePayment = () => {
    if (!isCurrentSalaryValid) {
      setActiveTab(0)
      setHasUserEnteredData(true)
      return
    }
    if (expectedSalaryData && !isExpectedSalaryValid) {
      setActiveTab(1)
      scrollTop()
      setHasUserEnteredData(true)
      return
    }
    if (!expectedSalaryData && !hasSeenExpectedSalaryPrompt) {
      setConfirmMessage(
        <span>
          You have not filled the <strong>‘Expected Salary’</strong> fields.
          <br />
          Please fill them before continuing.
        </span>,
      )
      setConfirmModalOpen(true)
      return
    }
    if (!expectedSalaryData && hasSeenExpectedSalaryPrompt) {
      setActiveTab(1)
      scrollTop()
      return
    }
    setPaymentModalOpen(true)
    setPaymentStatus('idle')
  }

  const handlePaymentConfirm = async (paymentFormData: any) => {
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

      let paymentData
      if (paymentFormData.method === 'saved') {
        paymentData = {
          save_card: true,
          customerProfileId: paymentFormData.customerProfileId,
          paymentProfileId: paymentFormData.paymentProfileId,
          email: paymentFormData.email,
          sal_id: salaryCompId,
          amount: 25.0,
          name_on_card: paymentFormData.name_on_card,
          card_type: paymentFormData.card_type,
        }
      } else {
        paymentData = preparePaymentData(paymentFormData, salaryCompId)
      }

      await makePayment(paymentData, userTemp, userLoggedIn)
      setPaymentStatus('success')
    } catch (error) {
      setPaymentStatus('error')
    }
  }

  const preparePaymentData = (formData: any, salaryCompId: string | null) => {
    if (formData.method === 'saved') {
      return {
        ...formData,
        sal_id: salaryCompId,
      }
    }

    if (formData.opaqueData) {
      return {
        sal_id: salaryCompId,
        amount: userType === 'companies' && !userLoggedIn ? 100.0 : 25.0,
        email: formData.email,
        opaque_data_descriptor: formData.opaqueData.dataDescriptor,
        opaque_data_value: formData.opaqueData.dataValue,
        card_type: cardDetails.type || 'Credit',
        name_on_card: formData.cardName,
        save_payment_details: formData.saveCard || false,
      }
    }
  }

  const handlePaymentClose = () => {
    if (paymentStatus !== 'processing') {
      setPaymentModalOpen(false)
      setPaymentStatus('idle')
    }
  }
  // Validation using the separate company lists
  const isCurrentSalaryValid =
    currentSalaryData?.base_salary &&
    currentSalaryData?.cash_bonus &&
    currentSalaryData?.stock_grant &&
    currentSalaryData?.role &&
    currentSalaryCompanies.length >= 6

  const isExpectedSalaryValid =
    expectedSalaryData?.base_salary &&
    expectedSalaryData?.cash_bonus &&
    expectedSalaryData?.stock_grant &&
    expectedSalaryData?.role &&
    expectedSalaryCompanies.length >= 6

  const disablePayment = userLoggedIn
    ? !isCurrentSalaryValid || !isExpectedSalaryValid
    : !isCurrentSalaryValid ||
      (!!expectedSalaryData && !isExpectedSalaryValid) ||
      (!expectedSalaryData && hasSeenExpectedSalaryPrompt)

  const tabsData = [
    { title: 'Current Salary', key: 'Current' },
    {
      title: userType === 'executives' ? 'Expected Salary' : 'Target Salary',
      key: 'Expected',
    },
  ]

  // Get selected count based on active tab for Footer
  const selectedCount =
    activeTab === 0
      ? currentSalaryCompanies.length
      : expectedSalaryCompanies.length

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

            {activeTab === 0 ? (
              <CurrentSalary
                data={jobrole}
                curCompany={curCompany}
                selectedCompanies={currentSalaryCompanies}
                onCompaniesChange={handleCurrentSalaryCompaniesChange}
                isCompaniesAutoPopulated={false}
              />
            ) : (
              <ExpectedSalary
                data={jobrole}
                curCompany={curCompany}
                currentSalaryData={currentSalaryData}
                selectedCompanies={expectedSalaryCompanies}
                onCompaniesChange={handleExpectedSalaryCompaniesChange}
                isCompaniesAutoPopulated={isCompaniesAutoPopulated}
                onRoleModified={() => setHasUserModifiedExpectedRole(true)}
              />
            )}
          </Tab.Container>
        </div>
      </div>

      <Footer
        selectedCount={selectedCount}
        totalCount={10}
        onMakePayment={handleMakePayment}
        disabled={disablePayment || dataLoading}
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
          setHasSeenExpectedSalaryPrompt(true)
          setConfirmModalOpen(false)
          scrollTop()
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

      {showOverlay && <ModalOverlay />}
    </>
  )
}

export default MainForm
