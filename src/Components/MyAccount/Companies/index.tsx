import React, { lazy, ReactNode, Suspense, useEffect, useState } from 'react'
import { Card, Tab } from 'react-bootstrap'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
} from '../../Common/Methods'
import myacccountStyle from '../Myaccount.module.scss'
import CustomTabs from '../../DashboardLayout/Common/customTabs'

import {
  getLoggedInUser,
  getProfileData,
} from '../../../pages/api/companiesLite'
import Datafetch from '../../../Buildprofile/DataFetching'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import Head from 'next/head'

interface DashboardLayoutProps {
  children?: ReactNode
}

// Lazy load components
const LazyPersonalInfo = lazy(() => import('./PersonalInfo'))
const LazyCompanyInfo = lazy(() => import('./CompanyInfo'))
const LazySecurityInfo = lazy(() => import('./Security'))
const LazyMemberShip = lazy(() => import('./MemberShip'))
const LazyCommunicationsPref = lazy(() => import('./CommunicationPref'))

const MyAccountCompanies: React.FC<DashboardLayoutProps> = () => {
  const { data, postdata } = Datafetch('public')
  useRemoveBodyBorder()
  const [users, SetUsers] = useState<any>()

  const [loading, setLoading] = useState(false)
  const [reLoad, setReload] = useState<any>()
  const [loadedTabs, setLoadedTabs] = useState<number[]>([])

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

  const params = window.location.hash.substring(1)
  const active = tabsData.findIndex((va) => va.key === params)
  const [activeTab, setActiveTab] = useState(active !== -1 ? active : 0)
  //const TabContentComponent = tabComponents[0]
  // Mark the active tab as loaded
  useEffect(() => {
    if (!loadedTabs.includes(activeTab)) {
      setLoadedTabs((prevTabs) => [...prevTabs, activeTab])
    }
  }, [activeTab, loadedTabs])

  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  const renderTabContent = () => {
    switch (activeTab) {
      case 0:
        return (
          <LazyPersonalInfo
            data={myaccount?.personalInfo}
            predata={data}
            postdata={postdata}
            setActiveTab={setActiveTab}
          />
        )
      case 1:
        return (
          <LazyCompanyInfo
            companydata={users}
            data={data}
            postdata={postdata}
          />
        )
      case 2:
        return <LazySecurityInfo data={users} predata={data} />
      case 3:
        return <LazyMemberShip companydata={myaccount?.companyInfo} />
      case 4:
        return <LazyCommunicationsPref />
      default:
        return null
    }
  }

  return (
    <div className={`${myacccountStyle.main_layout}`}>
      <div className={`${myacccountStyle.inner_layout}`}>
        <Head>
          <title>Actualized | Account Settings </title>
        </Head>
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
              {users &&
                postdata.length > 0 &&
                loadedTabs.includes(activeTab) && (
                  <Suspense
                    fallback={
                      <div>
                        <ModalOverlay />
                      </div>
                    }
                  >
                    {renderTabContent()}
                  </Suspense>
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
