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
import { getUserdetails } from '../../../pages/api/onboarding'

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
  const Tab1Content = () => <PersonalInfo data={myaccount} />
  const Tab2Content = () => <SecurityInfo data={myaccount} />
  const Tab3Content = () => <MemberShip data={myaccount} />
  const Tab4Content = () => <CommunicationsPref data={myaccount} />

  const tabComponents = [Tab1Content, Tab2Content, Tab3Content, Tab4Content]
  const [activeTab, setActiveTab] = useState(0)
  const TabContentComponent = tabComponents[activeTab]

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }

  React.useEffect(() => {
    getUserdetails().then((res: any) => {
      SetUsers(res?.data?.data?.[0])
    })
  }, [])
  console.log(users, 'users')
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

export default MyAccountExecutive
