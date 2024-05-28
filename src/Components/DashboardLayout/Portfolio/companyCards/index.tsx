import React from 'react'
import styles from './companyCards.module.scss'
import Image from 'next/image'
import dollarIcon from '../../../../../public/images/svg/dashboard/portfolio/$.svg'
// import mapIcon from "../../../../../public/images/svg/dashboard/portfolio/map-01.svg"
import userIcon from '../../../../../public/images/svg/dashboard/portfolio/users-03.svg'
import Link from 'next/link'
import { currencyConverter } from '../../../Common/Methods'

interface companyDataItem {
  text: string
  heading: string
  className?: string
  icon: any
}

export const CompanyCards = ({ companyData, edit }: any) => {
  // const revenue = companyData?.filter(
  //   (va: any) => va.answer_type === 'revenue',
  // )?.[0]?.answers
  const rev = companyData?.revenue
    ? currencyConverter(companyData?.revenue)
    : '--'
  // const noOfemp = companyData?.filter(
  //   (va: any) =>
  //     va.answer_type === 'employees' || va.answer_type === 'cEmployees',
  // )?.[0]?.answers
  const emp = companyData?.employees || '--'
  // const teamSize = companyData?.filter((va: any) => va.user_data)?.[0]
  //   ?.user_data?.[0]
  const sizeOfteam = companyData?.teamSize || '--'

  const directTeam = companyData?.directTeam || '--'

  const companyDatas: companyDataItem[] = [
    {
      icon: dollarIcon,
      heading: rev,
      text: 'Company Revenue',
    },
    {
      icon: userIcon,
      heading: emp,
      text: 'Employees',
      className: 'act-recbox--sec',
    },
    // {
    //   icon: mapIcon,
    //   heading: '7',
    //   text: 'Employees',
    //   className: 'act-recbox--thric'
    // },
    {
      icon: userIcon,
      heading: sizeOfteam,
      text: 'Team Size',
      className: 'act-recbox--fourth',
    },
    {
      icon: userIcon,
      heading: directTeam,
      text: 'Direct Team Size',
      className: 'act-recbox--fifth',
    },
  ]
  return (
    <ul className={`${styles['act-recbox-list']} pt-3 pt-md-4`}>
      {companyDatas.map((item: any, index: any) => (
        <li key={index} className={styles['act-recbox-list__item']}>
          <div
            className={`${styles['act-recbox']} ${
              (item.className as string) && styles[item.className as string]
            }`}
          >
            <div className={`${styles['act-recbox__cntinfo']} pe-md-4`}>
              {/* left */}
              <div className={styles['act-media']}>
                {/* left content */}
                <div
                  className={`${styles['act-recbox-squre']} ${styles['act-media__left']} act-flexVr`}
                >
                  <Image src={item.icon} alt="icon" />
                </div>
                {/* body content */}
                <div className={styles['act-media__body']}>
                  <h6 className="mb-0 fs-16 fw-semibold">{item.heading}</h6>
                  <span
                    className={`${styles['act-media__des']} fs-12 fw-medium`}
                  >
                    {item.text}
                  </span>
                </div>
              </div>

              {/* condition to apply*/}

              {(item.text === 'Team Size' ||
                item.text === 'Direct Team Size') &&
                edit && (
                  <Link
                    className={`${styles['act-linkedit']} fs-16 act-link act-link--info`}
                    href={'/executive-dashboard/account#current-company-info'}
                  >
                    Edit
                  </Link>
                )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default CompanyCards
