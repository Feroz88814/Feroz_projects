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
import { getCompaniesWithDesignation } from '../../pages/api/salaryComparison'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Components/DashboardLayout/Common/Title'
import PaymentModal from '../../Salarycomparison/PaymentModal'
import ConfirmationModal from '../../Salarycomparison/Mainform/ConfirmationModal'
import { usePathname } from 'next/navigation'
import { getUserdetails } from '../../pages/api/companiesOnboarding'
const MainForm: React.FC = () => {
  const router = useRouter()
//   const pathname = usePathname()
//   const isCompaniesLite = pathname?.includes('/companieslite')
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

  const { userLoggedIn } = React.useContext(CommonContext)
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false)
  const [isConfirmModalOpen, setConfirmModalOpen] = useState(false)
  const [confirmMessage, setConfirmMessage] = useState<ReactNode>('')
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
      title: 'Target Salary',
      key: 'Expected',
    },
  ]

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }

useEffect(() => {
  if (userLoggedIn) {
    getUserdetails()
      .then((res: any) => {
        const userData = res?.data?.[0]
        if (userData) {
          setCurCompany({
            role: userData.designation,
            companyName: userData.company_name,
            email: userData.email,
            firstName: userData.first_name,
            lastName: userData.last_name,
          })
        }
      })
      .catch((err) => console.error('Error fetching user details:', err))
  }
}, [userLoggedIn])

  // separate company states
  const [currentCompanies, setCurrentCompanies] = useState<string[]>([])
  const [expectedCompanies, setExpectedCompanies] = useState<string[]>([])

  const [curCompany, setCurCompany] = useState<any>({})
  const [loading, setLoading] = useState(false)

  const Tab1Content = () => (
    <CurrentSalary
      data={jobrole}
      curCompany={curCompany}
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

  const handlePrevStep = () => {
    router.push('/executive-dashboard/dashboard')
  }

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

  const handleMakePayment = async () => {
    if (userLoggedIn) {
      if (!isCurrentSalaryValid) {
        setActiveTab(0)
      }
      if (!isExpectedSalaryValid) {
        setActiveTab(1)
      }
      setPaymentModalOpen(true)
      return
    }
    if (!isCurrentSalaryValid) {
      setActiveTab(0)
    }

    if (expectedSalaryData && !isExpectedSalaryValid) {
      setActiveTab(1)
    }
    if (!expectedSalaryData) {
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
    setPaymentModalOpen(true)
  }

  console.log("--curr--",curCompany)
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
              title={'Benchmark C-Suite Salary'}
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
