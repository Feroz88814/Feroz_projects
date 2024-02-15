import React, { ReactNode, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Common/Methods'
import NavbarCustom from '../../DashboardLayout/navbarCustom'
import SideNavigation from '../../DashboardLayout/SideNavigation'
import dashboardStyle from '../../DashboardLayout/dashboardLayout.module.scss'
import myacccountStyle from '../Myaccount.module.scss'
import CustomTabs from '../../DashboardLayout/Common/customTabs'
import PersonalInfo from './PersonalInfo'
import CompanyInfo from './CompanyInfo'
import SecurityInfo from './Security'
import MemberShip from './MemberShip'
import CommunicationsPref from './CommunicationPref'

interface DashboardLayoutProps {
  children?: ReactNode
}

interface NavbarCustomProps {
  authorName: string
  authorDesignation: string
}

const authorName = 'John Doe'
const authorDesignation = 'Chief Executive Officer'

const MyAccountCompanies: React.FC<DashboardLayoutProps> = () => {
  useRemoveBodyBorder()

  const navbarCustomProps: NavbarCustomProps = {
    authorName,
    authorDesignation,
  }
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
  const Tab1Content: React.FC = () => (
    <div>
      <PersonalInfo data={myaccount?.personalInfo} />
    </div>
  )
  const Tab2Content: React.FC = () => (
    <div>
      <CompanyInfo companydata={myaccount?.companyInfo} />
    </div>
  )
  const Tab3Content: React.FC = () => (
    <div>
      <SecurityInfo companydata={myaccount?.companyInfo} />
    </div>
  )
  const Tab4Content: React.FC = () => (
    <div>
      <MemberShip companydata={myaccount?.companyInfo} />
    </div>
  )
  const Tab5Content: React.FC = () => (
    <div>
      <CommunicationsPref companydata={myaccount?.companyInfo} />
    </div>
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
    <div className={dashboardStyle.act_dashboardwraper}>
      <NavbarCustom {...navbarCustomProps} />
      <SideNavigation />
      <div
        className={`${dashboardStyle.act_dashboard_contentpage} act-sideexpand ${myacccountStyle.main_layout}`}
      >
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
            <div>{TabContentComponent && <TabContentComponent />}</div>
          </Tab.Container>
        </div>
      </div>
    </div>
  )
}

export default MyAccountCompanies
