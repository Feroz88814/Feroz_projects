import React, { ReactNode, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
} from '../../Common/Methods'
import myacccountStyle from '../Myaccount.module.scss'
import CustomTabs from '../../DashboardLayout/Common/customTabs'
import PersonalInfo from './PersonalInfo'
import SecurityInfo from './Security'
import MemberShip from './MemberShip'
import CommunicationsPref from './CommunicationPref'
import Datafetch from '../../../Onboarding/DataFetching'
import { getUserdetails } from '../../../pages/api/onboarding'
import { getProfileDetails } from '../../../pages/api/dashboard'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import Head from 'next/head'

interface DashboardLayoutProps {
  children?: ReactNode
}

const MyAccountExecutive: React.FC<DashboardLayoutProps> = () => {
  useRemoveBodyBorder()
  const { data } = Datafetch('c-suite-executive')
  const [users, SetUsers] = React.useState<any>()

  const roles = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const industry = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const myaccount = {
    personalInfo: {
      firstname: users?.first_name,
      lastname: users?.last_name !== null ? users?.last_name : '',
      roles: users?.user_type,
      phone: users?.phone,
      email: users?.user_email,
    },
    options: {
      roles: roles,
      industry: industry,
    },
  }
  const tabsData = [
    {
      title: 'Personal Information',
      key: 'personal',
    },
    {
      title: 'Security',
      key: 'security',
    },
    // {
    //   title: 'Membership Details',
    //   key: 'membership',
    // },
    // {
    //   title: 'Communications Preferences',
    //   key: 'preferences',
    // },
  ]

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }

  React.useEffect(() => {
    getUserdetails().then((res: any) => {
      SetUsers(res?.data?.data?.[0])
    })
  }, [])
  const [savedData, setSavedData] = useState<any>({})
  const [curCompany, setCurCompany] = useState<any>({})
  const [loading, setLoading] = useState(false)
  const [curStatusChanged, setCurStatusChanged] = useState(false)
  // Tab components
  const Tab1Content = () => (
    <PersonalInfo
      data={myaccount}
      savedData={savedData}
      curCompany={curCompany}
      setCurStatusChanged={setCurStatusChanged}
      setActiveTab={setActiveTab}
    />
  )
  const Tab2Content = () => <SecurityInfo data={myaccount} />
  const Tab3Content = () => (
    <MemberShip data={myaccount} setActiveTab={setActiveTab} />
  )
  const Tab4Content = () => <CommunicationsPref />

  const tabComponents = [Tab1Content, Tab2Content, Tab3Content, Tab4Content]
  const [activeTab, setActiveTab] = useState(0)
  const TabContentComponent = tabComponents[activeTab]

  React.useEffect(() => {
    setLoading(true)
    getProfileDetails()
      .then((res) => {
        setSavedData(res?.data?.data[0])
        setCurCompany(res?.data?.data[0]?.userAnswers[0])
        setLoading(false)
      })
      .catch((err) => {
        !err.response ? showToast('Networ Error') : showToast(err.message)
      })
    //.finally(() => setLoading(false))
  }, [curStatusChanged])

  return (
    <div className={`${myacccountStyle.main_layout}`}>
      <Head>
        <title>Actualized | Account Settings</title>
      </Head>
      <div className={`${myacccountStyle.inner_layout}`}>
        {users && (
          <Tab.Container id="myaccount" defaultActiveKey="0">
            <Card className={`p-4 pb-0 ${myacccountStyle.sticky_card}`}>
              <h1 className="h2 fw-semibold fs-32">
                {CapitalizeFirstLetter(myaccount?.personalInfo.firstname) +
                  ' ' +
                  CapitalizeFirstLetter(myaccount?.personalInfo.lastname) +
                  "'s Account"}{' '}
              </h1>
              <CustomTabs
                tabsData={tabsData}
                onTabSelect={handleTabSelect}
                layout="navLink"
                selectedTab={activeTab}
              />
            </Card>
            {users && TabContentComponent && <TabContentComponent />}
          </Tab.Container>
        )}
      </div>
      {loading && <ModalOverlay />}
    </div>
  )
}

export default MyAccountExecutive
