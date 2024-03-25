import React from 'react'
import styles from './portfolio.module.scss'
//import Redback from '../../../public/images/svg/redback.svg'
import Network from '../../../public/images/svg/network.svg'
import mapPicker from '../../../public/images/svg/dashboard/jobs/marker.svg'
import Image from 'next/image'
const AuthorPanel = (props: any) => {
  const { data } = props
  return (
    <div className="act-profile-container">
      <div className="act-profile-gradient"></div>
      <div className="profile-card">
        {data?.company_logo ? (
          <Image
            src={data?.company_logo}
            alt="Company Logo"
            width={100}
            height={100}
            className="mb-1"
          />
        ) : (
          <div style={{ width: '100px', height: '100px' }}>No image</div>
        )}
      </div>
      <div className="act-profile-heading">
        <div className="d-flex flex-column" style={{ height: '7vh' }}>
          <h4
            className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold fs-16`}
          >
            {data?.company_name}
          </h4>
          <p className="fs-20 txt-gray-40 fw-medium act-lettrspace1">
            {data?.company_overview}
          </p>
          <div className="act-profile-com mt-3">
            {data?.location && (
              <>
                <Image
                  src={mapPicker}
                  alt="Location"
                  width={17}
                  height={17}
                  className="mb-1"
                />
                <span className="fs-20 txt-gray-40 act-lettrspace1 m-2">
                  {data?.location}
                </span>
              </>
            )}
            {data?.website_url && (
              <>
                <Image
                  src={Network}
                  alt="download icon"
                  width={25}
                  height={25}
                  className="mb-1"
                />
                <span className="fs-20 txt-gray-40 act-lettrspace1 m-2">
                  {data?.website_url}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthorPanel
