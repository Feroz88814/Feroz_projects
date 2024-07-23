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
} from '../../Common/Methods'

const Insights = () => {
  useRemoveBodyBorder()
  const [dashData, setDashdata] = useState()
  const [loading, setLoading] = useState(false)
  const [download, setDownload] = useState(false)
  const [name, setName] = useState<any>()

  useEffect(() => {
    getDashboarddata()
      .then((res: any) => setDashdata(res.data?.answersdata))
      .catch((err) => showToast(err.message))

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

  return (
    <div className={`${insights['act-maincontent-wrap']} pt-md-3`}>
      <div className="act-flexVr justify-content-between mb-3 mb-md-0">
        <HeadingComponent title="More Insights" backButton={true} />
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
    </div>
  )
}

export default Insights
