import React, { useEffect, useState } from 'react'
//import Button from 'react-bootstrap/Button'
import { useWindowSize } from '../../Common/Methods'
import { Dropdown } from 'react-bootstrap'
import { getDashboarddata, getLoggedInUser } from '../../../pages/api/dashboard'
import Image from 'next/image'
import DashboardLayout from '../DashboardLayout'
import HeadingComponent from '../Common/Title'
import styles from './dashboard.module.scss'
import Link from 'next/link'
import downloadIcon from '../../../../public/images/svg/dashboard/download.svg'
import plusIcon from '../../../../public/images/svg/dashboard/plus.svg'
import TabsDasboard from './Tabsdasboard'
import dotIcon from "../../../../public/images/svg/dashboard/dots-icon.svg"

const Dashboard = () => {
  const [dashData, setDashdata] = useState()
  const [name, setName] = useState()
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

  const { width } = useWindowSize();

  const desktopWidthThreshold = 768;
  const isDesktop = width >= desktopWidthThreshold;

  return (
    <div>
      <DashboardLayout>
        {/* main head */}
        <div className={`${styles['act-dashboard-head']} py-2 py-md-2 mt-3 mt-md-3`}>
          <HeadingComponent title={`${name} 's Dashboard`} />
          {isDesktop ? ( <div className="act-btnContainer">
            <Link
              className="act-btn act-border act-border-gray act-flexVr d-flex gap-2"
              href={''}
            >
              <span>Download</span>
              <Image src={downloadIcon} alt="download icon" />
            </Link>
            <Link
              className="act-btn act-border act-border-gray act-flexVr d-flex gap-2"
              href={'/onboarding'}
            >
              <span>Update My Profile </span>
              <Image src={plusIcon} alt="download icon" />
            </Link>
          </div>)  : (
              <Dropdown className='act-mob-dropdown' align={{ lg: 'start' }}>
                <Dropdown.Toggle className='act-dropdow-overide' id="dropdown-basic">
                  <Image src={dotIcon} alt="dot menu" />
                </Dropdown.Toggle>
          
                <Dropdown.Menu>
                  <Dropdown.Item href="#/action-1">Download</Dropdown.Item>
                  <Dropdown.Item href="#/action-2">Update My Profile</Dropdown.Item>
                </Dropdown.Menu>
            </Dropdown>
          )}
          
        </div>
        {dashData && <TabsDasboard data={dashData} />}
      </DashboardLayout>
    </div>
  )
}

export default Dashboard
