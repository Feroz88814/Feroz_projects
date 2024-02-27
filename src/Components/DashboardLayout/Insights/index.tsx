import React from 'react'
import Image from 'next/image'
import DashboardLayout from '../DashboardLayout'
import CardTabs from './cardTabs'
import HeadingComponent from '../Common/Title'
import insights from "./insigts.module.scss"
import downloadIcon from "../../../../public/images/svg/dashboard/download.svg";
// import BackIcon from '../../Common/BackIcon'

const Insights = () => {
  console.log('Rendering Insights')
  return (
    <DashboardLayout>
      <div className={`${insights['act-maincontent-wrap']} pt-md-3`}>
        {/* Header */}
        <div className='act-flexVr justify-content-between'>
            <HeadingComponent title="More Insights" backButton={true} />
            <button className='act-btn act-border act-border-gray act-btndownload'>
              <span>Download</span>
              <Image src={downloadIcon} alt="download icon" />
            </button>
        </div>
        <CardTabs />
      </div>
    </DashboardLayout>
  )
}

export default Insights
