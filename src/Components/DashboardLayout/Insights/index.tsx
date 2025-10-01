import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import CardTabs from './cardTabs'
import HeadingComponent from '../Common/Title'
import insights from './insigts.module.scss'
import downloadIcon from '../../../../public/images/svg/dashboard/download.svg'
import { getDashboarddata, getLoggedInUser } from '../../../pages/api/dashboard'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
  useWindowSize,
} from '../../Common/Methods'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import ExistinguserTitle from '../../../Salarycomparison/Common/ExistinguserTitle'

const Insights = () => {
  useRemoveBodyBorder()
  const [dashData, setDashdata] = useState()
  const [loading, setLoading] = useState(false)
  const [download, setDownload] = useState(false)
  const [name, setName] = useState<any>()
  const [initialLoading, setInitialLoading] = useState(false)
  useEffect(() => {
    setInitialLoading(true)
    getDashboarddata()
      .then((res: any) => setDashdata(res.data?.answersdata))
      .catch((err) => showToast(err.message))
      .finally(() => setInitialLoading(false))

    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const usera = loggedInuser && JSON.parse(loggedInuser)
      setName(
        CapitalizeFirstLetter(usera?.first_name) +
          ' ' +
          CapitalizeFirstLetter(usera?.last_name),
      )
    }
  }, [])

  const downloadInsight = () => {
    setDownload(true)
    setLoading(true)
  }
  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  return (
    <div className={`${insights['act-maincontent-wrap']} pt-md-3`}>
      <div className="act-flexVr justify-content-between mb-3 mb-md-0">
        <HeadingComponent title="More Insights" backButton={true} />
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
      {dashData && (
        <CardTabs
          dashData={dashData}
          download={download}
          setDownload={setDownload}
          setLoading={setLoading}
          name={name}
        />
      )}
      <div className='mb-5 p-2'>
        <ExistinguserTitle />
      </div>

      {initialLoading && <ModalOverlay />}
    </div>
  )
}

export default Insights
