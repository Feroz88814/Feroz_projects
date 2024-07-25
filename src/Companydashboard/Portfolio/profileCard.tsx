import React from 'react'
import { Card } from 'react-bootstrap'
import styles from './portfolio.module.scss'
import Network from '../../../public/images/svg/network.svg'
import mapPicker from '../../../public/images/svg/dashboard/jobs/marker.svg'
import Image from 'next/image'
import Company from '../../../public/images/company_logo.jpg'
import { ensureHttpUrl } from '../../Components/Common/Methods'

const AuthorPanel = (props: any) => {
  const { data } = props
  return (
    <Card className="act-profile-container border-0">
      <div className="act-profile-gradient"></div>
      <div className="mx-md-5 mx-3">
        <div className="profile-card p-5 mx-auto mx-md-0 mb-1">
          {data?.company_logo ? (
            <Image
              src={data?.company_logo}
              alt="Company Logo"
              width={100}
              height={100}
            />
          ) : (
            <Image src={Company} alt="Company Logo" width={100} height={100} />
          )}
        </div>
        <div
          className={`act-profile-heading ${data?.company_logo ? '' : 'mt-3'}`}
        >
          <h4
            className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold fs-16`}
          >
            {data?.company_name}
          </h4>
          <p className="fs-20 txt-gray-40 fw-medium act-lettrspace1 text-break">
            {data?.company_overview}
          </p>
          <div className="act-profile-com mt-3">
            {data?.location && (
              <div className="d-block">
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
              </div>
            )}
            {data?.website_url && (
              <div className="d-block">
                <Image
                  src={Network}
                  alt="download icon"
                  width={25}
                  height={25}
                  className="mb-1"
                />
                <span className="fs-20 txt-gray-40 act-lettrspace1 m-2">
                  {data?.website_url ? ensureHttpUrl(data?.website_url) : ''}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </Card>
  )
}

export default AuthorPanel
