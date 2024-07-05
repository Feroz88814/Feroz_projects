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
  const totalExperience = companiesData12
    ? companiesData12.map((item: any) =>
        item.user_experience.reduce(
          (total: any, company: any) => total + (company.experience_years || 0),
          0,
        ),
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
        <h2 className="fs-24">
          Total Experience as a <br /> {companiesData12?.[0]?.user_role}
        </h2>
        <div>
          <b className="fs-32 text-primary fw-bold">{totalExperience} yrs</b>
        </div>
      </div>

      <div className="m-lg-4">
        <ProgressBarComponent paths={paths} totalExperience={totalExperience} />

        {/* Companies data */}
        <ul
          className={`${styles['act-companies-list']} d-flex act-list-dynamic`}
          style={{ gridTemplateColumns: `repeat(${numColumns}, 1fr)` }}
        >
          {companiesData12?.map(
            (company: any, index: number) =>
              company?.user_experience.map((exp: any, expIndex: number) => (
                <>
                  <li
                    key={expIndex}
                    className={styles['act-companies-list__item']}
                  >
                    <div
                      className={styles['act-gradient-circle']}
                      style={{ backgroundColor: paths[index % 2]?.color }} // Apply optional chaining here
                    ></div>
                    <div
                      className={`${styles['act-companyexp']} fw-semibold fs-20 txt-blue-70`}
                    >
                      {' '}
                      {exp.company_name
                        ? exp.company_name
                        : 'No Company Found' +
                          '-' +
                          (exp.experience_years > 1
                            ? exp.experience_years
                              ? exp.experience_years
                              : 0 + ' years'
                            : exp.experience_years
                              ? exp.experience_years
                              : 0 + ' year')}
                    </div>
                    {/* <div>{exp?.start_date && exp?.start_date?.slice(0, 4) + " - " + exp?.end_date?.slice(0, 4)}</div> */}
                    <div>
                      {exp?.experience_years ? exp?.experience_years : 0}
                    </div>
                    <div>
                      {exp?.industry && exp?.industry?.replaceAll('_', ' ')}
                    </div>
                    <div>{exp?.location && exp?.location}</div>
                  </li>
                </>
              )),
          )}
        </ul>
      </div>
    </div>
  )
}

export default TotalExperience
