import React, { useState } from 'react'
import styles from './tabsdashboard.module.scss'
import ProfileContent from '../Tabscontent/Profile/Profile1'
import { useWindowSize } from '../../../../../Components/Common/Methods'
import ContentModal from '../Preferences/ModalContent/ContentModal'
import CardTabs from '../../../../Common/cardTabs'

const OfferDeclined = (props: any) => {
  const { setLoading, searchParams } = props
  const [activeTab, setActiveTab] = useState<string>(
    (props.userData && props?.userData[0]?.shortlisted_id) || '',
  )
  const { width } = useWindowSize()
  const [showModal, setShowModal] = useState<boolean>(false)
  const handleClose = () => setShowModal(false)

  const handleTabSelect = (shortlistedId: string) => {
    setActiveTab(shortlistedId)
    setShowModal(true)
  }

  React.useEffect(() => {
    setActiveTab(props?.userData?.[0]?.shortlisted_id)
  }, [props?.userData])

  const filteredUserData = props.userData?.filter(
    (userData: any) => userData.shortlisted_id === activeTab,
  )

  return (
    <>
      {props.userData && props.userData.length === 0 ? (
        <p className="d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 ">
          NO DATA FOUND
        </p>
      ) : (
        <div className="row">
          <CardTabs
            tabsData={props.userData}
            onTabSelect={handleTabSelect}
            layout={width < 768 ? 'buttonTabs' : undefined}
          />
          <div
            className={`${styles['act-cardtab-content']} col-md-8 mt-3 mt-md-0`}
          >
            {width < 768 ? (
              <ContentModal
                show={showModal}
                handleClose={handleClose}
                filteredUserData={filteredUserData}
                setLoading={setLoading}
                searchParams={searchParams}
                onTabChange={props.onTabChange}
                title="Offer Declined"
              />
            ) : (
              <ProfileContent
                filteredUserData={filteredUserData}
                setLoading={setLoading}
                searchParams={searchParams}
                onTabChange={props.onTabChange}
              />
            )}
          </div>
        </div>
      )}
    </>
  )
}
export default OfferDeclined
