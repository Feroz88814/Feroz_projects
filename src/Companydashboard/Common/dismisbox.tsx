// DismissibleAlert.js

import React, { useState } from 'react'
import Alert from 'react-bootstrap/Alert'
import styles from '../../Companydashboard/dashboard/Csuit/CFO/Tabsdasboard/tabsdashboard.module.scss'
import Image from 'next/image'
const DismissibleAlert = ({ title, title2, icon }: any) => {
  const [showAlert, setShowAlert] = useState(true)

  const handleAlertClose = () => {
    setShowAlert(false)
  }

  return (
    <>
      {showAlert && (
        <Alert
          variant="custom" // Use your custom class for the background color
          onClose={handleAlertClose}
          dismissible
          className={`${styles['act-dismiss-alert']}`} // Apply your custom class for the left border
          
        >
          <div className="d-flex  ">
            <div><Image src={icon} alt="warning icon" className="mx-2" /></div>
            <div className={`ms-md-2 align-self-center` }>
              
              {title} &nbsp;<strong>{title2}</strong>
            </div>
          </div>
        </Alert>
      )}
    </>
  )
}

export default DismissibleAlert
