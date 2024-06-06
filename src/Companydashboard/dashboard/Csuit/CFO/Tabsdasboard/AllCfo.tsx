import React, { useState } from 'react'
import CustomTabs from '../../../../Common/customTabs'
import styles from './tabsdashboard.module.scss'
import ProfileContent from '../Tabscontent/Profile/Profile1'
import { useWindowSize } from '../../../../../Components/Common/Methods'

const AllCfo = (props: any) => {
  const [activeTab, setActiveTab] = useState<string>('')
  const { setLoading, searchParams } = props
  React.useEffect(() => {
    setActiveTab(props?.userData?.[0]?.shortlisted_id)
  }, [props?.userData])

  const handleTabSelect = (shortlistedId: string) => {
    setActiveTab(shortlistedId)
  }

  const { width } = useWindowSize()
  const filteredUserData = props.userData?.filter(
    (userData: any) => userData.shortlisted_id === activeTab,
  )

  return (
    <>
      {props.userData?.length > 0 ? (
        <div className="row d-flex px-0">
          <CustomTabs
            tabsData={props.userData}
            onTabSelect={handleTabSelect}
            layout={width < 768 ? 'buttonTabs' : undefined}
          />

          <div
            className={`${styles['act-cardtab-content']} col-lg-8 mt-3 mt-md-0 px-0`}
          >
            <ProfileContent
              filteredUserData={filteredUserData}
              setLoading={setLoading}
              searchParams={searchParams}
              onTabChange={props.onTabChange}

            />
          </div>
        </div>
      ) : (
        <p className="d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 ">
          NO DATA FOUND
        </p>
      )}
    </>
  )
}
export default AllCfo
