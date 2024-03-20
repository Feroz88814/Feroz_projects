import React from 'react';
import HeadingComponent from '../Common/Title';
import styles from './portfolio.module.scss';
import dynamic from 'next/dynamic';
const ProgressBarComponent = dynamic(() => import('./Svg/halfPie'), { ssr: false });

const TotalExperience = ({ companiesData12 }: any) => {
  const totalExperience = Array.isArray(companiesData12)
  ? companiesData12.reduce((total: any, company: any) => total + company.experience, 0)
  : 0;

  const paths = [
    { id: 'company1', color: '#113D6B', duration: 1000, value: 5},
    { id: 'company2', color: '#FFA30D', duration: 2000, value: 1},
    { id: 'company3', color: '#FF0000', duration: 1500, value: 1},
    { id: 'company4', color: '#000000', duration: 1500, value: 1}
];


  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={styles['act-panelhead-row']}>
        <HeadingComponent title="Total Experience as a Chief Financial Officer" subTitle={true} />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{totalExperience} Yrs</b>
        </span>
      </div>
      <ProgressBarComponent paths={paths} totalExperience={totalExperience}  />
      <ul className={styles['act-companies-list']}>
        {companiesData12.map((company: any, index: number) => (
          <li className={styles['act-companies-list__item']} key={index}>
            <div
              className={styles['act-gradient-circle']}
            ></div>
            <span className='fw-semibold fs-20 txt-blue-70'>{company.name} - {company.experience} years</span>
            <span className='fs-12'>{company.companyType}</span>
            <span className='fs-12'>{company.location}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TotalExperience;
