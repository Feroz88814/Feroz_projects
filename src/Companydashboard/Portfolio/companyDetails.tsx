import React from 'react'
import styles from './portfolio.module.scss'
import Image from 'next/image'
import company from '../../../public/images/Companies/company2.png'
import Dollar from '../../../public/images/Companies/dollar_icon.png'
import GroupIcon from '../../../public/images/Companies/group_icon.png'
import Location from '../../../public/images/Companies/location_icon.png'
import Profile from '../../../public/images/Companies/profile_2.png'

interface companyDataItem {
  text: string
  heading: string
  className?: string
  icon: any
}

const companyData: companyDataItem[] = [
  {
    icon: company,
    heading: 'Public Company',
    text: 'Since June 29, 2010',
  },
  {
    icon: Dollar,
    heading: '$500,000 Dollars',
    text: 'Net Income',
  },
  {
    icon: Location,
    heading: '10 Countries',
    text: 'Locations',
  },
  {
    icon: GroupIcon,
    heading: '300,000',
    text: 'Total Employees',
  },
  {
    icon: Profile,
    heading: '14',
    text: 'Employees who report to CEO',
  },
]

export const CompanyCards = () => {
  return (
    <>
      <div className="act-panel act-panel--shadow">
        <h4
          className={`act-lettrspace1 ${styles['act-panelheading']} mb-1 fw-semibold`}
        >
          Company Details
        </h4>
        <div className={`d-flex mt-4 justify-content-between`}>
          {companyData.map((item, index) => (
            <div key={index} className={styles.companyDetail}>
              <div className={`d-flex gap-3`}>
                <div className={`${styles['company-icons']} mt-2 p-3`}>
                  <Image
                    src={item.icon}
                    alt={item.heading}
                    width={24}
                    height={24}
                  />
                </div>

                <div className="mt-3">
                  <p className="fw-semibold">{item.heading}</p>
                  <span className="fs-12 txt-gray-40">{item.text}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default CompanyCards
