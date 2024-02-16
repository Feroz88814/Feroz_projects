import React, { ReactNode, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Common/Methods'
import myacccountStyle from '../Myaccount.module.scss'
import CustomTabs from '../../DashboardLayout/Common/customTabs'
import PersonalInfo from './PersonalInfo'
import SecurityInfo from './Security'
import MemberShip from './MemberShip'
import CommunicationsPref from './CommunicationPref'
import DashboardLayout from '../../DashboardLayout/DashboardLayout'
import Datafetch from '../../../Onboarding/DataFetching'

interface DashboardLayoutProps {
  children?: ReactNode
}

const MyAccountExecutive: React.FC<DashboardLayoutProps> = () => {
  useRemoveBodyBorder()
  const { data } = Datafetch('c-suite-executive')
  console.log(data, 'data')

  const roles = data[0]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const industry = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )
  const company = [
    { value: '1', label: 'SVK Company' },
    { value: '2', label: 'Fint Solution' },
    { value: '3', label: 'SS Info Tech' },
  ]
  const yearsofexp = [
    { value: '1', label: '1' },
    { value: '2', label: '2' },
    { value: '3', label: '3' },
    { value: '4', label: '4' },
  ]
  const location = [
    { value: '1', label: 'New York,NY' },
    { value: '2', label: 'Buffalo, NY' },
    { value: '3', label: 'Rochester,NY' },
    { value: '4', label: 'Yonkers,NY' },
    { value: '5', label: 'Syracuse,NY' },
    { value: '6', label: 'Albany,NY' },
  ]
  console.log(roles, 'rolesss')
  const myaccount = {
    personalInfo: {
      firstname: 'Christie',
      lastname: 'Rose',
      roles: 'Chief Exectutive Officer',
      phone: '9899898989',
      email: 'christie.rose@gmail.com',
    },
    options: {
      roles: roles,
      company: company,
      yearsofexp: yearsofexp,
      industry: industry,
      location: location,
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
      <PersonalInfo data={myaccount} />
    </div>
  )

  const Tab2Content: React.FC = () => (
    <div>
      <SecurityInfo data={myaccount} />
    </div>
  )
  const Tab3Content: React.FC = () => (
    <div>
      <MemberShip data={myaccount} />
    </div>
  )
  const Tab4Content: React.FC = () => (
    <div>
      <CommunicationsPref data={myaccount} />
    </div>
  )

  const tabComponents = [Tab1Content, Tab2Content, Tab3Content, Tab4Content]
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
            <div>{TabContentComponent && <TabContentComponent />}</div>
          </Tab.Container>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default MyAccountExecutive
