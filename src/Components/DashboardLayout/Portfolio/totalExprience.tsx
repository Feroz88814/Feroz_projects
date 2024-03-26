import React, { useEffect, useState } from 'react'
import HeadingComponent from '../Common/Title'
import styles from './portfolio.module.scss'
import dynamic from 'next/dynamic'
const ProgressBarComponent = dynamic(() => import('./Svg/halfPie'), {
  ssr: false,
})

const TotalExperience = ({ companiesData12 }: any) => {
  const totalExperience = Array.isArray(companiesData12)
    ? companiesData12.reduce(
        (total: number, company: any) => total + company.experience,
        0,
      )
    : 0

  const [numColumns, setNumColumns] = useState(4) // Initially 2 columns

  useEffect(() => {
    if (companiesData12.length > 4) {
      setNumColumns(4)
    } else {
      setNumColumns(2)
      document
        .querySelector('.act-list-dynamic')
        ?.classList.add(`${styles['act-listmax']}`)
    }
    return () => {
      document
        .querySelector('.act-list-dynamic')
        ?.classList.remove(`${styles['act-listmax']}`)
    }
  }, [companiesData12])
  
  console.log('rj',companiesData12)

  const paths = [
    { color: '#14336E', value: companiesData12[0].experience },
    { color: '#1B489E', value: companiesData12[1].experience },
    { color: '#1B66CC', value: companiesData12[2].experience },
    { color: '#4895FF', value: companiesData12[3].experience},
    { color: '#80B3FA', value: companiesData12[4].experience},
    { color: '#AFD1F6', value: companiesData12[5].experience},
    { color: '#E4F1FF', value: companiesData12[6].experience},
    { color: '#AFD1F6', value: companiesData12[7].experience}
  ]

  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={`${styles['act-panelhead-row']} mb-4 mb-md-0`}>
        <HeadingComponent
          title="Total Experience as a Chief Financial Officer"
          subTitle={true}
        />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{totalExperience} Yrs</b>
        </span>
      </div>

      <ProgressBarComponent paths={paths} totalExperience={totalExperience} />

      {/* Companies data */}
      <ul
        className={`${styles['act-companies-list']} act-list-dynamic`}
        style={{ gridTemplateColumns: `repeat(${numColumns}, 1fr)` }}
      >
        {companiesData12.map((company: any, index: number) => (
          <li className={styles['act-companies-list__item']} key={index}>
            <div
              className={styles['act-gradient-circle']}
              style={{ backgroundColor: paths[index % paths.length].color }}
            ></div>
            <span className={`${styles['act-companyexp']} fw-semibold fs-20 txt-blue-70`}>
              {company.name} - {company.experience} years
            </span>
            <span className="fs-12">{company.companyType}</span>
            <span className="fs-12">{company.location}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default TotalExperience
