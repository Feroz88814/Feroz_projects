import React from 'react'
import HeadingComponent from '../Common/Title'
import styles from './portfolio.module.scss'
import Pie from './Svg' // Ensure that the correct import path is used for the Pie component

interface GradientColor {
  colorPair: [string, string]
}

const WorkExperience = ({ companiesData }: any) => {
  const totalExperience = companiesData?.[0]?.totalExperience
  const companyData = companiesData?.[0]?.userData || []
  const gradientColors: GradientColor[] = [
    { colorPair: ['#214B9C', '#15387D'] },
    { colorPair: ['#214B9C', '#214B9C'] },
    { colorPair: ['#7192F1', '#4065CE'] },
    { colorPair: ['#DEE3FB', '#C2CCFF'] },
    { colorPair: ['#AFD1F6', '#AFD1F6'] },
    { colorPair: ['#E4F1FF', '#E4F1FF'] },
    { colorPair: ['#AFD1F6', '#AFD1F6'] },
    { colorPair: ['#101b6e', '#E4F1FF'] },
    { colorPair: ['#a8aaba', '#4065CE'] },
    { colorPair: ['#81849c', '#C2CCFF'] },
    { colorPair: ['#373840', '#4065CE'] },
    { colorPair: ['#484f99', '#C2CCFF'] },
  ]

  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={styles['act-panelhead-row']}>
        <HeadingComponent title="Total Work Experience" subTitle={true} />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{totalExperience ? totalExperience : 0} Yrs</b>
        </span>
      </div>
      <div className="my-md-1">
        {/* Render the Pie component with companiesData and gradientColors */}
        <Pie companiesData={companyData} gradientColors={gradientColors} />
        <ul className={`${styles['act-companies-list']} pt-3`}>
          {companyData.map((company: any, index: number) => (
            <li className={styles['act-companies-list__item']} key={index}>
              <div
                className={styles['act-gradient-circle']}
                style={{
                  background: `linear-gradient(to right, ${gradientColors[
                    index
                  ].colorPair.join(', ')})`,
                }}
              ></div>
              <span
                className={`${styles['act-pieyear']} fw-semibold fs-20 txt-blue-70`}
              >
                {company.company_name} -{' '}
                {company.total_experience
                  ? company.total_experience
                  : company.overall_experience}{' '}
                years
              </span>
              <span className="fs-12">
                {company.industry?.replaceAll('_', ' ')}
              </span>
              <span className="fs-12">{company.location}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default WorkExperience
