import React, { useEffect, useState } from 'react'
import styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import { getDashboarddata, getLoggedInUser } from '../../pages/api/dashboard'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
  useWindowSize,
} from '../../Components/Common/Methods'
import Image from 'next/image'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import MarketContent from './marketContent'
import HeadingComponent from '../../Companydashboard/Common/Title'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import downloadIcon from '../../../public/images/svg/dashboard/download.svg'
import { CommonContext } from '../../Components/Common/GlobalContext'
import { getSalaryComparisonById } from '../../pages/api/salaryComparison'
import { getUserTempToken } from '../../pages/api/onboarding'
const RoleBenchmarked = () => {
  useRemoveBodyBorder()
  const [dashData, setDashdata] = useState()
  const [loading, setLoading] = useState(false)
  const [download, setDownload] = useState(false)
  const [name, setName] = useState<any>()
  const [initialLoading, setInitialLoading] = useState(false)

  const downloadInsight = () => {
    setDownload(true)
    setLoading(true)
  }
  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

console.log("--dashb--",dashData)
  return (
    <>
      <div className="border-bottom pb-3">
        <div className="act-flexVr justify-content-between pt-3 px-5">
          <HeadingComponent title="Your role. Benchmarked!" backButton={true} />
          <OverlayTrigger
            overlay={(props) => (
              <Tooltip {...props} className="onboardingTooltip">
                Your download will take a few minutes
              </Tooltip>
            )}
            delay={{ show: 250, hide: 250 }}
            show={download ? true : false}
            defaultShow={false}
            placement={isDesktop ? 'left' : 'bottom'}
          >
            <button
              className="act-btn act-border act-border-gray act-btndownload"
              onClick={downloadInsight}
            >
              <span>Download</span>
              {loading ? (
                <span className="spinner-border spinner-border-sm" />
              ) : (
                <Image src={downloadIcon} alt="download icon" />
              )}
            </button>
          </OverlayTrigger>
        </div>
      </div>
      <div className={`${styles['act-maincontent-wrap']} pt-md-3`}>
        <MarketContent />
        {initialLoading && <ModalOverlay />}
      </div>
    </>
  )
}

export default RoleBenchmarked
