import React from 'react'
import styles from './portfolio.module.scss'
import Redback from '../../../public/images/svg/redback.svg'
import Network from '../../../public/images/svg/network.svg'
import mapPicker from '../../../public/images/svg/dashboard/jobs/marker.svg'
import Image from 'next/image'
const AuthorPanel = () => {
  return (
    <div className="act-profile-container">
      <div className="act-profile-gradient"></div>
      <div className="profile-card">
        <Image
          src={Redback}
          alt="download icon"
          width={100}
          height={100}
          className="mb-1"
        />
      </div>
      <div className="act-profile-heading">
        <div className="d-flex flex-column" style={{ height: '7vh' }}>
          <h4
            className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold fs-16`}
          >
            Redback Networks
          </h4>
          <p className="fs-20 txt-gray-40 fw-medium act-lettrspace1">
            Telecommunications equipment company
          </p>
          <div className="act-profile-com mt-3">
            <Image
              src={mapPicker}
              alt="download icon"
              width={17}
              height={17}
              className="mb-1"
            />
            <span className="fs-20 txt-gray-40 act-lettrspace1 m-2">
              California
            </span>
            <Image
              src={Network}
              alt="download icon"
              width={25}
              height={25}
              className="mb-1"
            />
            <span className="fs-20 txt-gray-40 act-lettrspace1 m-2">
              https://www.ericsson.com
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthorPanel
