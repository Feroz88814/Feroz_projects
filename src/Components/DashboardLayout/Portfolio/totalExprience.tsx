import React, { useEffect, useState } from 'react'
import HeadingComponent from '../Common/Title'
import styles from './portfolio.module.scss'
import dynamic from 'next/dynamic'
import { removeUnderscore } from '../../Common/Methods'
const ProgressBarComponent = dynamic(() => import('./Svg/halfPie'), {
  ssr: false,
})

const TotalExperience = ({ companiesData12 }: any) => {
  const totalExperience = companiesData12?.totalExperience
  const companyData = React.useMemo(
    () => companiesData12?.userData || [],
    [companiesData12?.userData],
  )
  const [numColumns, setNumColumns] = useState(4) // Initially 2 columns

  useEffect(() => {
    if (companyData.length > 4) {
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
  }, [companyData])

  const colorCode = [
    '#14336E',
    '#1B489E',
    '#1B66CC',
    '#4895FF',
    '#80B3FA',
    '#AFD1F6',
    '#E4F1FF',
    '#AFD1F6',
  ]
  const paths: any = []
  companyData?.map((va: any, index: number) => {
    paths.push({ color: colorCode[index], value: Number(va.total_experience) })
  })

  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={`${styles['act-panelhead-row']} mb-4 mb-md-0`}>
        <HeadingComponent
          title={`Total Experience  ${
            companyData?.[0]?.role ? 'as a ' + companyData?.[0]?.user_role : ''
          }`}
          subTitle={true}
        />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{totalExperience ? totalExperience : 0} yrs</b>
        </span>
      </div>

      {paths.length > 0 && (
        <>
          <ProgressBarComponent
            paths={paths}
            totalExperience={totalExperience}
            role={companyData}
          />

          <ul
            className={`${styles['act-companies-list']} act-list-dynamic`}
            style={{ gridTemplateColumns: `repeat(${numColumns}, 1fr)` }}
          >
            {companyData.map((company: any, index: number) => (
              <li className={styles['act-companies-list__item']} key={index}>
                <div
                  className={styles['act-gradient-circle']}
                  style={{ backgroundColor: paths[index % paths.length].color }}
                ></div>
                <span
                  className={`${styles['act-companyexp']} fw-semibold fs-20 txt-blue-70`}
                >
                  {company.company_name} - {company.total_experience} years
                </span>
                <span className="fs-12">
                  {removeUnderscore(company.industry)}
                </span>
                <span className="fs-12">{company.location}</span>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  )
}

export default TotalExperience
