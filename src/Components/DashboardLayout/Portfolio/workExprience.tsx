import React from 'react'
import HeadingComponent from '../Common/Title'
import styles from './portfolio.module.scss'
import Pie from './Svg'

const WorkExperience = ({ experience, companiesData }: any) => {
  const totalExperience = Array.isArray(companiesData)
    ? companiesData.reduce((total: any, company: any) => total + company.experience, 0)
    : 0;

  const gradientColors = [
    ['#112C60', '#06132C'],
    ['#7192F1', '#4065CE'],
    ['#214B9C', '#214B9C'],
    ['#DEE3FB', '#C2CCFF'],
  ]

  const calculateGradientColor = (experience: number): string[] => {
    if (experience < 3) {
      return gradientColors[0];
    } else {
      const index = (experience - 3) % (gradientColors.length - 1) + 1;
      return gradientColors[index];
    }
  };
  
  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={styles['act-panelhead-row']}>
        <HeadingComponent title="Total Work Experience" subTitle={true} />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{totalExperience} Yrs</b>
        </span>
      </div>
      <div className="mt-md-5">
        <Pie
          experience={experience}
          companiesData={companiesData}
          gradientColors={gradientColors}
        />
         <ul className={styles['act-companies-list']}>
            {companiesData.map((company: any, index: number) => (
              <li className={styles['act-companies-list__item']} key={index}>
            <div
                className={styles['act-gradient-circle']}
                style={{
                  background: `linear-gradient(to right, ${calculateGradientColor(company.experience).join(', ')})`
                }}
              ></div>
                <span className='fw-semibold fs-20 txt-blue-70'>{company.name} - {company.experience} years</span>
                <span className='fs-12'>{company.companyType}</span>
                <span className='fs-12'>{company.location}</span>
              </li>
            ))}
        </ul>
      </div>
    </div>
  )
}

export default WorkExperience
