import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import DashboardLayout from '../DashboardLayout'
import CardTabs from './cardTabs'
import HeadingComponent from '../Common/Title'
import insights from './insigts.module.scss'
import downloadIcon from '../../../../public/images/svg/dashboard/download.svg'
import { getDashboarddata } from '../../../pages/api/dashboard'
// import BackIcon from '../../Common/BackIcon'

const Insights = () => {
  const [dashData, setDashdata] = useState()
  useEffect(() => {
    getDashboarddata()
      .then((res: any) => {
        setDashdata(res.data?.answersdata)
      })
      .catch((err) => console.log(err))
  }, [])

  return (
    <DashboardLayout>
      <div className={`${insights['act-maincontent-wrap']} pt-md-3`}>
        {/* Header */}
        <div className="act-flexVr justify-content-between mb-3 mb-md-0">
          <HeadingComponent title="More Insights" backButton={true} />
          <button className="act-btn act-border act-border-gray act-btndownload">
            <span>Download</span>
            <Image src={downloadIcon} alt="download icon" />
          </button>
        </div>
        {dashData && <CardTabs dashData={dashData} />}
      </div>
    </DashboardLayout>
  )
}

export default Insights
