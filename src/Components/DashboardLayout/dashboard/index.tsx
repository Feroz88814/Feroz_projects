import React, { useEffect, useState } from 'react'
//import Button from 'react-bootstrap/Button'
import {
  CapitalizeFirstLetter,
  useRemoveBodyBorder,
  useWindowSize,
} from '../../Common/Methods'
import { Dropdown, OverlayTrigger, Tooltip } from 'react-bootstrap'
import { getDashboarddata, getLoggedInUser } from '../../../pages/api/dashboard'
import Image from 'next/image'
import HeadingComponent from '../Common/Title'
import styles from './dashboard.module.scss'
//import Link from 'next/link'
import downloadIcon from '../../../../public/images/svg/dashboard/download.svg'
import plusIcon from '../../../../public/images/svg/dashboard/plus.svg'
import TabsDasboard from './Tabsdasboard'
import dotIcon from '../../../../public/images/svg/dashboard/dots-icon.svg'
import { useRouter } from 'next/router'
import { updateBatchNo } from '../../../pages/api/onboarding'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import Head from 'next/head'

const Dashboard = () => {
  useRemoveBodyBorder()
  const router = useRouter()
  const [dashData, setDashdata] = useState()
  const [name, setName] = useState<any>()
  const [getId, setId] = useState<any>()
  const [loading, setLoading] = useState(false)

  const [initialLoading, setInitialLoading] = useState(false)

  useEffect(() => {
    setInitialLoading(true)
    getDashboarddata()
      .then((res: any) => setDashdata(res.data?.answersdata))
      .catch((err) => console.log(err))
      .finally(() => setInitialLoading(false))
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const usera = JSON.parse(loggedInuser)
      setName(
        CapitalizeFirstLetter(usera?.first_name) +
          ' ' +
          CapitalizeFirstLetter(usera?.last_name),
      )
    }
  }, [])

  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  const download = () => {
    setId('See Allid')
    setLoading(true)
  }
  const updateMyprofile = () => {
    updateBatchNo().then((res: any) => {
      if (res?.data?.success) {
        localStorage.setItem('identifiy', 'yes')
        router.push('/onboarding')
      } else {
        console.log('Some things went wrong')
      }
    })
  }
  return (
    <div>
      <Head>
        <title>Actualized | Executive Dashboard</title>
      </Head>
      <div
        className={`${styles['act-dashboard-head']} py-2 py-md-2 mt-3 mt-md-3`}
      >
        {name && <HeadingComponent title={`${name}'s Dashboard`} />}
        {isDesktop ? (
          <div className="act-btnContainer">
            <OverlayTrigger
              overlay={(props) => (
                <Tooltip {...props} className="onboardingTooltip">
                  Your download will take a few minutes
                </Tooltip>
              )}
              delay={{ show: 250, hide: 250 }}
              show={loading ? true : false}
              defaultShow={false}
              placement={isDesktop ? 'left' : 'bottom'}
            >
              <div
                className="act-btn act-border act-border-gray act-flexVr d-flex gap-2"
                onClick={download}
              >
                <span>Download</span>
                {loading ? (
                  <span className="spinner-border spinner-border-sm" />
                ) : (
                  <Image src={downloadIcon} alt="download icon" />
                )}
              </div>
            </OverlayTrigger>
            <div
              className="act-btn act-border act-border-gray act-flexVr d-flex gap-2"
              onClick={updateMyprofile}
            >
              <span>Update My Profile </span>
              <Image src={plusIcon} alt="download icon" />
            </div>
          </div>
        ) : (
          <Dropdown className="act-mob-dropdown" align={{ lg: 'start' }}>
            <OverlayTrigger
              overlay={(props) => (
                <Tooltip {...props} className="onboardingTooltip">
                  Your download will take a few minutes
                </Tooltip>
              )}
              delay={{ show: 250, hide: 250 }}
              show={loading ? true : false}
              defaultShow={false}
              placement={isDesktop ? 'left' : 'bottom'}
            >
              <Dropdown.Toggle
                className="act-dropdow-overide"
                id="dropdown-basic"
              >
                <Image src={dotIcon} alt="dot menu" />
              </Dropdown.Toggle>
            </OverlayTrigger>

            <Dropdown.Menu>
              <Dropdown.Item onClick={download}>Download</Dropdown.Item>
              <Dropdown.Item onClick={updateMyprofile}>
                Update My Profile
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        )}
      </div>
      {dashData && (
        <TabsDasboard
          data={dashData}
          activeTabs={getId}
          setLoading={setLoading}
          setId={setId}
          name={name}
        />
      )}
      {initialLoading && <ModalOverlay />}
    </div>
  )
}

export default Dashboard
