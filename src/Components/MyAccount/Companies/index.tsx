import React, { ReactNode, useEffect, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
} from '../../Common/Methods'
import myacccountStyle from '../Myaccount.module.scss'
import CustomTabs from '../../DashboardLayout/Common/customTabs'
import PersonalInfo from './PersonalInfo'
import CompanyInfo from './CompanyInfo'
import SecurityInfo from './Security'
import MemberShip from './MemberShip'
import CommunicationsPref from './CommunicationPref'
import {
  getLoggedInUser,
  getProfileData,
} from '../../../pages/api/companiesLite'
import Datafetch from '../../../Buildprofile/DataFetching'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
interface DashboardLayoutProps {
  children?: ReactNode
}
const MyAccountCompanies: React.FC<DashboardLayoutProps> = () => {
  const { data, postdata } = Datafetch('public')
  useRemoveBodyBorder()
  const [users, SetUsers] = useState<any>()

  const [loading, setLoading] = useState(false)
  const [reLoad, setReload] = useState<any>()

  useEffect(() => {
    if (reLoad || reLoad === undefined) {
      getLoggedInUser().then(() => {
        setLoading(true)
        getProfileData()
          .then((res: any) => {
            if (res?.data?.success) {
              SetUsers(res?.data?.data[0])
              setReload(false)
              setLoading(false)
            } else showToast(res.data.message)
          })
          .catch((err) => showToast(err.message))
        //.finally(() => setLoading(false))
      })
    }
  }, [reLoad])

  const myaccount = {
    personalInfo: {
      firstname: users?.first_name || '',
      lastname: users?.last_name || '',
      designation: users?.designation,
      phone: users?.phone,
      email: users?.email,
      user_profile: users?.user_profile,
    },
    companyInfo: {
      orgName: users?.company_name,
      location: users?.location,
      type_of_business: users?.company_type,
      industry: users?.industry_group,
      url: users?.website_url,
      about: users?.about_redback_networks,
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
    // {
    //   title: 'Communications Preferences',
    //   key: 'preferences',
    // },
  ]

  // Tab components
  const Tab1Content = () => (
    <PersonalInfo
      data={myaccount?.personalInfo}
      predata={data}
      postdata={postdata}
      // setLoading={setLoading}
      // setReload={setReload}
      // setActiveTab={setActiveTab}
    />
  )
  const Tab2Content = () =>
    postdata && (
      <CompanyInfo
        companydata={users}
        data={data}
        postdata={postdata}
        // setLoading={setLoading}
        // setReload={setReload}
        // setActiveTab={setActiveTab}
      />
    )

  const Tab3Content = () => <SecurityInfo data={users} predata={data} />
  const Tab4Content = () => <MemberShip companydata={myaccount?.companyInfo} />
  const Tab5Content = () => <CommunicationsPref />

  const tabComponents = [
    Tab1Content,
    Tab2Content,
    Tab3Content,
    Tab4Content,
    Tab5Content,
  ]
  const params = window.location.hash.substring(1)
  const active = tabsData.findIndex((va) => va.key === params)
  const [activeTab, setActiveTab] = useState(active !== -1 ? active : 0)
  const TabContentComponent = tabComponents[activeTab]

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }

  return (
    <div className={`${myacccountStyle.main_layout}`}>
      <div className={`${myacccountStyle.inner_layout}`}>
        <Tab.Container id="myaccount" defaultActiveKey="0">
          {!loading && postdata.length > 0 && (
            <>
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
              {users && TabContentComponent && postdata.length > 0 && (
                <TabContentComponent />
              )}
            </>
          )}
        </Tab.Container>
      </div>
      {loading && <ModalOverlay />}
    </div>
  )
}

export default MyAccountCompanies
