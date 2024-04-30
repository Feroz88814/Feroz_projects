import React, { useState } from 'react'
import CustomTabs from '../../../../Common/customTabs'
import styles from './tabsdashboard.module.scss'
import ProfileContent from '../Tabscontent/Profile/Profile1'
import { useWindowSize } from '../../../../../Components/Common/Methods'

const ShortListed = (props: any) => {
  const [activeTab, setActiveTab] = useState<string>(
    (props?.userData && props?.userData[0]?.shortlisted_id) || '',
  )

  const handleTabSelect = (shortlistedId: string) => {
    setActiveTab(shortlistedId)
  }

  const { width } = useWindowSize()

  return (
    <>
      {props?.userData && props.userData.length === 0 ? (
        <p className="d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 ">
          NO DATA FOUND
        </p>
      ) : (
        <div className="row">
          <CustomTabs
            tabsData={props.userData}
            onTabSelect={handleTabSelect}
            layout={width < 768 ? 'buttonTabs' : undefined}
          />
          <div
            className={`${styles['act-cardtab-content']} col-md-8 mt-3 mt-lg-0`}
          >
            <ProfileContent activeTab={activeTab} user={props.userData} />
          </div>
        </div>
      )}
    </>
  )
}
export default ShortListed
