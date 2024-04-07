import React, { useEffect, useState } from 'react'
// import HeadingComponent from '../../../../Common/Title'
import styles from '../../../../../Components/DashboardLayout/Portfolio/portfolio.module.scss'
import dynamic from 'next/dynamic'
const ProgressBarComponent = dynamic(
  () =>
    import('../../../../../Components/DashboardLayout/Portfolio/Svg/halfPie'),
  {
    ssr: false,
  },
)

const TotalExperience = ({ companiesData12 }: any) => {
  const [numColumns, setNumColumns] = useState(4) // Initially 2 columns

  const totalExperience = Array.isArray(companiesData12)
    ? companiesData12.reduce(
        (total: number, company: any) => total + company?.experience || 0, // Apply optional chaining here
        0,
      )
    : 0

  useEffect(() => {
    if (Array.isArray(companiesData12) && companiesData12.length > 4) {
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

  const paths = [
    { color: '#14336E', value: 1 },
    { color: '#1B489E', value: 3 },
    { color: '#1B66CC', value: 2 },
    { color: '#4895FF', value: 1 },
    // { color: '#80B3FA', value: 1 },
    // { color: '#AFD1F6', value: 1 },
    // { color: '#E4F1FF', value: 1 },
    // { color: '#AFD1F6', value: 1 },
  ]

  return (
    <div className="act-border-rec">
      {/* <HeadingComponent
        title="Total Experience as a Chief Financial Officer"
        subTitle={true}
      /> */}
      <div className="d-flex justify-content-between">
        <h2>
          Total Experience as a <br /> Chief Financial Officer
        </h2>
        <div>
          <b className="fs-2 text-primary fw-bold">{totalExperience} Yrs</b>
        </div>
      </div>

      <div className="m-4">
        <ProgressBarComponent paths={paths} totalExperience={totalExperience} />

        {/* Companies data */}
        <ul
          className={`${styles['act-companies-list']} act-list-dynamic`}
          style={{ gridTemplateColumns: `repeat(${numColumns}, 1fr)` }}
        >
          {companiesData12?.map((company: any, index: number) => (
            <li className={styles['act-companies-list__item']} key={index}>
              <div
                className={styles['act-gradient-circle']}
                style={{ backgroundColor: paths[index % paths.length]?.color }} // Apply optional chaining here
              ></div>
              <span
                className={`${styles['act-companyexp']} fw-semibold fs-20 txt-blue-70`}
              >
                {company?.name} - {company?.experience} years
              </span>
              <span className="fs-12">{company?.companyType}</span>
              <span className="fs-12">{company?.location}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default TotalExperience
