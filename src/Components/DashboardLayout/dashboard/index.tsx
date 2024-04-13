import React, { useEffect, useState } from 'react'
//import Button from 'react-bootstrap/Button'
import { useWindowSize } from '../../Common/Methods'
import { Dropdown } from 'react-bootstrap'
import { getDashboarddata, getLoggedInUser } from '../../../pages/api/dashboard'
import Image from 'next/image'
import DashboardLayout from '../DashboardLayout'
import HeadingComponent from '../Common/Title'
import styles from './dashboard.module.scss'
//import Link from 'next/link'
import downloadIcon from '../../../../public/images/svg/dashboard/download.svg'
import plusIcon from '../../../../public/images/svg/dashboard/plus.svg'
import TabsDasboard from './Tabsdasboard'
import dotIcon from '../../../../public/images/svg/dashboard/dots-icon.svg'
import { useRouter } from 'next/router'
import { updateBatchNo } from '../../../pages/api/onboarding'

const Dashboard = () => {
  const router = useRouter()
  const [dashData, setDashdata] = useState()
  const [name, setName] = useState()
  const [getId, setId] = useState<any>()
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    getDashboarddata()
      .then((res: any) => {
        setDashdata(res.data?.answersdata)
      })
      .catch((err) => console.log(err))
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      setName(JSON.parse(loggedInuser).first_name)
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
      <DashboardLayout>
        {/* main head */}
        <div
          className={`${styles['act-dashboard-head']} py-2 py-md-2 mt-3 mt-md-3`}
        >
          {name && <HeadingComponent title={`${name}'s Dashboard`} />}
          {isDesktop ? (
            <div className="act-btnContainer">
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
              <Dropdown.Toggle
                className="act-dropdow-overide"
                id="dropdown-basic"
              >
                <Image src={dotIcon} alt="dot menu" />
              </Dropdown.Toggle>

              <Dropdown.Menu>
                <Dropdown.Item href="#/action-1" onClick={download}>
                  Download
                </Dropdown.Item>
                <Dropdown.Item href="#/action-2">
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
      </DashboardLayout>
    </div>
  )
}

export default Dashboard
