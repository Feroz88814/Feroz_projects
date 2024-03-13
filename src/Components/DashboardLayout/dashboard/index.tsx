import React, { useEffect, useState } from 'react'
//import Button from 'react-bootstrap/Button'
import Image from 'next/image'
import DashboardLayout from '../DashboardLayout'
import HeadingComponent from '../Common/Title'
import styles from './dashboard.module.scss'
import Link from 'next/link'
import downloadIcon from '../../../../public/images/svg/dashboard/download.svg'
import plusIcon from '../../../../public/images/svg/dashboard/plus.svg'
import TabsDasboard from './Tabsdasboard'
import { getDashboarddata, getLoggedInUser } from '../../../pages/api/dashboard'
import { useWindowSize } from '../../Common/Methods'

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
        <div className={`${styles['act-dashboard-head']} py-md-2 mt-3 mt-md-3`}>
          <HeadingComponent title={`${name} 's Dashboard`} />
          {isDesktop && ( <div className="act-btnContainer">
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
<<<<<<< Updated upstream
            </Link>
          </div>
=======
            </Button>
          </div>)}
>>>>>>> Stashed changes
        </div>
        {dashData && <TabsDasboard data={dashData} />}
      </DashboardLayout>
    </div>
  )
}

export default Dashboard
