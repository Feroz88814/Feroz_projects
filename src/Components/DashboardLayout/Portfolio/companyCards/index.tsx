import React from 'react';
import styles from "./companyCards.module.scss";
import Image from 'next/image';
import dollarIcon from "../../../../../public/images/svg/dashboard/portfolio/$.svg"
// import mapIcon from "../../../../../public/images/svg/dashboard/portfolio/map-01.svg"
import userIcon from "../../../../../public/images/svg/dashboard/portfolio/users-03.svg"
import Link from 'next/link';
import { currencyConverter } from '../../../Common/Methods';

interface companyDataItem {
    text: string;
    heading: string
    className?: string;
    answerType: string;
    icon: any;
  }

export const CompanyCards = ({companyData : companySizeData} : any) => {

  const companyData: companyDataItem[] = [
    {
      icon: dollarIcon,
      heading: '5 Million',
      answerType: "revenue",
      text: 'Company Revenue',
    },
    {
      icon: userIcon,
      heading: '899',
      text: 'Employees',
      answerType: "employees",
      className: 'act-recbox--sec'
    },
    {
      icon: userIcon,
      heading: '89',
      text: 'Team Size',
      answerType: "",
      className: 'act-recbox--fourth'
    },
    {
      icon: userIcon,
      heading: '14',
      text: 'Direct Team Size',
      answerType: "",
      className: 'act-recbox--fifth'
    }
  ]

  const mergedArray = companyData.map((item, index) => {
    if (index === 0 || index === 1) { 
        const answerType = index === 0 ? 'revenue' : 'employees'; 
        const correspondingObject = companySizeData && companySizeData?.find((obj : any) => {
         console.log("answer_type", obj.answer_type  , answerType)
          return obj.answer_type === answerType
        }); 
        console.log("correspondingObject" , correspondingObject)
        if (correspondingObject) {
          return { ...item, heading: correspondingObject.answers[0] }; 
        }
    }
    return item;
  }); 

  return (
    <ul className={`${styles['act-recbox-list']} pt-3 pt-md-4`}>
      {mergedArray && mergedArray.map((item, index) => (
        <li key={index} className={styles['act-recbox-list__item']}>
          <div className={`${styles['act-recbox']} ${(item.className as string) && styles[item.className as string]}`}>
            <div className={`${styles['act-recbox__cntinfo']} pe-md-4`}>
              {/* left */}
              <div className={styles['act-media']}>
                {/* left content */}
                <div className={`${styles['act-recbox-squre']} ${styles['act-media__left']} act-flexVr`}>
                    <Image src={item.icon} alt="icon" />
                </div>
                {/* body content */}
                <div className={styles['act-media__body']}>
                  <h6 className='mb-0 fs-16 fw-semibold'>{currencyConverter(item.heading)}</h6>
                  <span className={`${styles['act-media__des']} fs-12 fw-medium`}>{item.text}</span>
                </div>
              </div>
              
              {/* condition to apply*/}

              {(item.text === 'Team Size' || item.text === 'Direct Team Size') && (
                <Link className={`${styles['act-linkedit']} fs-16 act-link act-link--info`} href={'/executive-dashboard/account'}>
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

export default CompanyCards;
