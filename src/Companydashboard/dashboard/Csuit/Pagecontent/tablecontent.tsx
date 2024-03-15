import React from 'react'
import Image from 'next/image'
import profile from '../../../../../public/images/dashboard/profile_icon.png'
import styles from './MyTable.module.scss'

const TableContent = () => {
  const data = {
    profile: profile,
    columns: [
      { heading: 'Years in Current Role', value: '3 Years' },
      { heading: 'Years as CFO', value: '6 Years' },
      { heading: 'Total Work Experience', value: '10 Years' },
      { heading: 'Company’s Annual Revenue', value: '$400Mn' },
      { heading: 'Employee Size', value: '10,1000' },
    ],
  }

  return (
    <>
      <div className="container">
        <div className={`${styles.customBox} mt-4`}>
          <div>
            <Image
              src={data.profile}
              alt="download icon"
              width={80}
              height={80}
            />
          </div>
          {data.columns.map((column, index) => (
            <div
              key={index}
              className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
            >
              <div className={`${styles.textHeading} fs-14`}>
                {column.heading}
              </div>
              <p className="fw-semibold my-2">{column.value}</p>
            </div>
          ))}
          <div>
            <button
              type="submit"
              className="act-btn act-btn-primary fs-12 m-3 w-100"
            >
              Connect
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className={`${styles.customBox} mt-4`}>
          <div>
            <Image
              src={data.profile}
              alt="download icon"
              width={80}
              height={80}
            />
          </div>
          {data.columns.map((column, index) => (
            <div
              key={index}
              className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
            >
              <div className={`${styles.textHeading} fs-14`}>
                {column.heading}
              </div>
              <p className="fw-semibold my-2">{column.value}</p>
            </div>
          ))}
          <div>
            <button
              type="submit"
              className="act-btn act-btn-primary fs-12 m-3 w-100"
            >
              Connect
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className={`${styles.customBox} mt-4`}>
          <div>
            <Image
              src={data.profile}
              alt="download icon"
              width={80}
              height={80}
            />
          </div>
          {data.columns.map((column, index) => (
            <div
              key={index}
              className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
            >
              <div className={`${styles.textHeading} fs-14`}>
                {column.heading}
              </div>
              <p className="fw-semibold my-2">{column.value}</p>
            </div>
          ))}
          <div>
            <button
              type="submit"
              className="act-btn act-btn-primary fs-12 m-3 w-100"
            >
              Connect
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className={`${styles.customBox} mt-4`}>
          <div>
            <Image
              src={data.profile}
              alt="download icon"
              width={80}
              height={80}
            />
          </div>
          {data.columns.map((column, index) => (
            <div
              key={index}
              className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
            >
              <div className={`${styles.textHeading} fs-14`}>
                {column.heading}
              </div>
              <p className="fw-semibold my-2">{column.value}</p>
            </div>
          ))}
          <div>
            <button
              type="submit"
              className="act-btn act-btn-primary fs-12 m-3 w-100"
            >
              Connect
            </button>
          </div>
        </div>
      </div>
      <div className="container">
        <div className={`${styles.customBox} mt-4`}>
          <div>
            <Image
              src={data.profile}
              alt="download icon"
              width={80}
              height={80}
            />
          </div>
          {data.columns.map((column, index) => (
            <div
              key={index}
              className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
            >
              <div className={`${styles.textHeading} fs-14`}>
                {column.heading}
              </div>
              <p className="fw-semibold my-2">{column.value}</p>
            </div>
          ))}
          <div>
            <button
              type="submit"
              className="act-btn act-btn-primary fs-12 m-3 w-100"
            >
              Connect
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

export default TableContent
