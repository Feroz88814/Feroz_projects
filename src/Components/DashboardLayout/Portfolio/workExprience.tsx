import React from 'react';
import HeadingComponent from '../Common/Title';
import styles from './portfolio.module.scss';
import Pie from './Svg'; // Ensure that the correct import path is used for the Pie component

interface GradientColor {
  colorPair: [string, string];
}

const WorkExperience = ({ companiesData }: any) => {
  const totalExperience = Array.isArray(companiesData)
    ? companiesData.reduce((total: any, company: any) => total + company.experience, 0)
    : 0;

  const gradientColors: GradientColor[] = [
    { colorPair: ['#214B9C', '#15387D'] },
    { colorPair: ['#214B9C', '#214B9C'] },
    { colorPair: ['#7192F1', '#4065CE'] },
    { colorPair: ['#DEE3FB', '#C2CCFF'] },
    // { colorPair: ['#80B3FA', '#80B3FA'] },
  ];

  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={styles['act-panelhead-row']}>
        <HeadingComponent title="Total Work Experience" subTitle={true} />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{totalExperience} Yrs</b>
        </span>
      </div>
      <div className="my-md-1">
        {/* Render the Pie component with companiesData and gradientColors */}
        <Pie companiesData={companiesData} gradientColors={gradientColors} />
        <ul className={`${styles['act-companies-list']} pt-3`}>
          {companiesData.map((company: any, index: number) => (
            <li className={styles['act-companies-list__item']} key={index}>
              {/* Render company details */}
              <div
                className={styles['act-gradient-circle']}
                style={{
                  background: `linear-gradient(to right, ${gradientColors[index].colorPair.join(', ')})`,
                }}
              ></div>
              <span className={`${styles['act-pieyear']} fw-semibold fs-20 txt-blue-70`}>{company.name} - {company.experience} years</span>
              <span className="fs-12">{company.companyType}</span>
              <span className="fs-12">{company.location}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default WorkExperience;
