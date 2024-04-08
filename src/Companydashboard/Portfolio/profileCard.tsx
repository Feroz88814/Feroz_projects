import React from 'react'
import { Card, Col, Row } from 'react-bootstrap'
import styles from './portfolio.module.scss'
import Network from '../../../public/images/svg/network.svg'
import mapPicker from '../../../public/images/svg/dashboard/jobs/marker.svg'
import Image from 'next/image'

const AuthorPanel = (props: any) => {
  const { data } = props
  return (
    <Card className="act-profile-container border-0">
      <div className="act-profile-gradient"></div>
      <div className="mx-5">
        <div className="profile-card p-5">
          {data?.company_logo ? (
            <Image
              src={data?.company_logo}
              alt="Company Logo"
              width={100}
              height={100}
              className="mb-1"
            />
          ) : (
            <p>No image</p>
          )}
        </div>
        <div className="act-profile-heading">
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
    </Card>
  )
}

export default AuthorPanel
