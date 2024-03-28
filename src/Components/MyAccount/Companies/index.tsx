import React, { ReactNode, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Common/Methods'
import myacccountStyle from '../Myaccount.module.scss'
import CustomTabs from '../../DashboardLayout/Common/customTabs'
import PersonalInfo from './PersonalInfo'
import CompanyInfo from './CompanyInfo'
import SecurityInfo from './Security'
import MemberShip from './MemberShip'
import CommunicationsPref from './CommunicationPref'
import dynamic from 'next/dynamic'
// import DashboardLayout from '../../DashboardLayout/DashboardLayout'

interface DashboardLayoutProps {
  children?: ReactNode
}
const DashboardLayout = dynamic(
  () => {
    return import('../../DashboardLayout/DashboardLayout')
  },
  { ssr: false },
)
const MyAccountCompanies: React.FC<DashboardLayoutProps> = () => {
  useRemoveBodyBorder()

  const myaccount = {
    personalInfo: {
      firstname: 'Christie',
      lastname: 'Rose',
      roles: 'Chief Exectutive Officer',
      phone: '9899898989',
      email: 'christie.rose@gmail.com',
    },
    companyInfo: {
      orgName: 'Sheldon',
      location: 'Buffalo, New York',
      type_of_business: 'Public',
      industry: 'Software and Services',
      url: 'www.tesla.com',
      about: 'About us..',
    },
  }
  const tabsData = [
    {
      title: 'Personal Information',
      key: 'personal',
    },
    {
      title: 'Company Information',
      key: 'company',
    },
    {
      title: 'Security',
      key: 'security',
    },
    {
      title: 'Membership Details',
      key: 'membership',
    },
    {
      title: 'Communications Preferences',
      key: 'preferences',
    },
  ]
  // Tab components
  const Tab1Content = () => <PersonalInfo data={myaccount?.personalInfo} />
  const Tab2Content = () => <CompanyInfo companydata={myaccount?.companyInfo} />
  const Tab3Content = () => (
    <SecurityInfo companydata={myaccount?.companyInfo} />
  )
  const Tab4Content = () => <MemberShip companydata={myaccount?.companyInfo} />
  const Tab5Content = () => (
    <CommunicationsPref companydata={myaccount?.companyInfo} />
  )

  const tabComponents = [
    Tab1Content,
    Tab2Content,
    Tab3Content,
    Tab4Content,
    Tab5Content,
  ]
  const [activeTab, setActiveTab] = useState(0)
  const TabContentComponent = tabComponents[activeTab]

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }

  return (
    <div className={`${myacccountStyle.main_layout}`}>
      <DashboardLayout>
        <div className={`${myacccountStyle.inner_layout}`}>
          <Tab.Container id="myaccount" defaultActiveKey="0">
            <Card className="p-4 pb-0">
              <h1 className="h2 fw-semibold fs-32">
                {myaccount?.personalInfo.firstname +
                  ' ' +
                  myaccount?.personalInfo.lastname +
                  "'s Account"}{' '}
              </h1>
              <CustomTabs
                tabsData={tabsData}
                onTabSelect={handleTabSelect}
                layout="navLink"
              />
            </Card>
            {TabContentComponent && <TabContentComponent />}
          </Tab.Container>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default MyAccountCompanies
