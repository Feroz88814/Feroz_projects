import React from 'react'
import { Offcanvas } from 'react-bootstrap'
import BackIcon from '../../../../../../Components/Common/BackIcon'
import ProfileContent from '../../Tabscontent/Profile/Profile1'
import styles from './modal.module.scss'

function ContentModal({
  show,
  handleClose,
  filteredUserData,
  setLoading,
  searchParams,
  onTabChange,
  title,
}: any) {
  return (
    <div>
      <Offcanvas
        className={styles.preferencesModal}
        show={show}
        onHide={handleClose}
        placement="end"
      >
        <Offcanvas.Header
          className={`${styles.preferencesModalHead} py-3 px-4`}
          closeButton
        >
          <Offcanvas.Title className={styles.modalhead}>
            <BackIcon
              strokeColor="#000000"
              onClick={handleClose}
              className={styles.backicon_style}
            />
            {title}
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className={`${styles.preferencesModalBody} p-0`}>
          <div
            className={styles.preferencesTabs}
            style={{ margin: '12px 12px 100px 12px ' }}
          >
            <ProfileContent
              filteredUserData={filteredUserData}
              setLoading={setLoading}
              searchParams={searchParams}
              onTabChange={onTabChange}
            />
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  )
}

export default ContentModal
