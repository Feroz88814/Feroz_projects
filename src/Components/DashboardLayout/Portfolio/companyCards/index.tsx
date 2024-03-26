import React from 'react';
import styles from "./companyCards.module.scss";
import Image from 'next/image';
import dollarIcon from "../../../../../public/images/svg/dashboard/portfolio/$.svg"
import mapIcon from "../../../../../public/images/svg/dashboard/portfolio/map-01.svg"
import userIcon from "../../../../../public/images/svg/dashboard/portfolio/users-03.svg"

interface companyDataItem {
    text: string;
    heading: string
    className?: string;
    icon: any;
  }

const companyData: companyDataItem[] = [
  {
    icon: dollarIcon,
    heading: '5 Million',
    text: 'Median',
  },
  {
    icon: userIcon,
    heading: '899',
    text: 'Company Revenue',
    className: 'act-recbox--sec'
  },
  {
    icon: mapIcon,
    heading: '7',
    text: 'Employees',
    className: 'act-recbox--thric'
  },
  {
    icon: userIcon,
    heading: '89',
    text: 'Countries',
    className: 'act-recbox--fourth'
  },
  {
    icon: userIcon,
    heading: '14',
    text: 'Direct Team Size',
    className: 'act-recbox--fifth'
  }
]


export const CompanyCards = () => {
  return (
    <ul className={`${styles['act-recbox-list']} pt-3 pt-md-4`}>
      {companyData.map((item, index) => (
        <li key={index} className={styles['act-recbox-list__item']}>
          <div className={`${styles['act-recbox']} ${(item.className as string) && styles[item.className as string]}`}>
            <div className={styles['act-recbox__cntinfo']}>
              <div className={styles['act-media']}>
                {/* left content */}
                <div className={`${styles['act-recbox-squre']} ${styles['act-media__left']} act-flexVr`}>
                    <Image src={item.icon} alt="icon" />
                </div>
                {/* body content */}
                <div className={styles['act-media__body']}>
                  <h6 className='mb-0 fs-16 fw-semibold'>{item.heading}</h6>
                  <span className={`${styles['act-media__des']} fs-12 fw-medium`}>{item.text}</span>
                </div>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default CompanyCards;
