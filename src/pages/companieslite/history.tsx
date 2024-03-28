import React from 'react'
import DashboardLayout from '../../Companydashboard'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { Dropdown } from 'react-bootstrap'
import BackIcon from '../../Components/Common/BackIcon'
const data = [
  {
    startDate: 'Nov 01, 2023',
    name: 'Ana Alvarez',
    role: 'Chief Financial Officer (CFO)',
    decisionDate: 'Jan 06, 2024',
    processingDays: 67,
    status: 'Accepted',
  },
  {
    startDate: 'Oct 20, 2023',
    name: 'Blake Diamond',
    role: 'Chief Human Resources Officer (CHRO)',
    decisionDate: 'Jan 03, 2024',
    processingDays: 75,
    status: 'Accepted',
  },
  {
    startDate: 'Nov 01, 2023',
    name: 'Chloe Carter',
    role: 'Chief Operating Officer',
    decisionDate: 'Dec 23, 2023',
    processingDays: 67,
    status: 'Declined',
  },
]

const RolesList = () => {
  const router = useRouter()
  const handlePrevStep = () => {
    router.push('/companieslite/roleslist')
  }

  return (
    <div>
      <DashboardLayout>
        <div className={`${styles['act-list-head']} px-5`}>
          <div className={styles.act_backBtn} onClick={handlePrevStep}>
            <BackIcon />
          </div>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent title="History" />
          </div>
          <div className="btn-drop-down d-flex gap-3 ">
            <Dropdown className="d-flex">
              <Dropdown.Toggle variant="" className={` border-black px-5 m-1`}>
                All Time
              </Dropdown.Toggle>
              <Dropdown.Menu>
                <Dropdown.Item href="#">
                  <input type="checkbox" /> 2024
                </Dropdown.Item>
                <Dropdown.Item href="#">
                  <input type="checkbox" /> 2023
                </Dropdown.Item>
                <Dropdown.Item href="#">
                  <input type="checkbox" /> 2022
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
            <div>
              <button type="submit" className="act-btn act-btn-primary fs-14">
                Start New Search
              </button>
            </div>
          </div>
        </div>
        <div className={`${styles['history-table']} px-5`}>
          {/* <div
            className={`${styles['history_headings']} d-flex justify-content-between gap-3 p-4 mt-4 border`}
          >
            {HeadingsList.columns.map((item, index) => (
              <div
                key={index}
                className={`${styles['view-search-heading']}  fw-semibold`}
              >
                {item.heading}
              </div>
            ))}
          </div>

          <div
            className={`${styles['view-search-item']} d-flex justify-content-around gap-3  mt-4 `}
          >
            {DataList.columns.map((item, index) => (
              <div
                key={index}
                className={`${styles['view-search-heading']}  fw-semibold`}
              >
                {item.value}
              </div>
            ))}
          </div> */}

          <div className={`${styles['history-table-head']} d-flex`}>
            <div className={`${styles['col_3']} align-self-center`}>
              <p className="fs-16 fw-semibold">Search Start Date</p>
            </div>
            <div className={`${styles['col_4']} align-self-center`}>
              <p className="fs-16 fw-semibold">Name</p>
            </div>
            <div className={`${styles['col_5']} align-self-center`}>
              <p className="fs-16 fw-semibold">Role</p>
            </div>
            <div className={`${styles['col_6']} align-self-center`}>
              <p className="fs-16 fw-semibold">Decision Date</p>
            </div>
            <div className={`${styles['col_2']} align-self-center`}>
              <p className="fs-16 fw-semibold">Processing days</p>
            </div>
            <div className={`${styles['col_1']} align-self-center`}>
              <p className="fs-16 fw-semibold">Status</p>
            </div>
          </div>
          {data.map((item, index) => (
            <div
              key={index}
              className={`${styles['history-table-body']} d-flex`}
            >
              <div className={`${styles['col_3']} align-self-center`}>
                <p className="fs-16 fw-semibold">{item.startDate}</p>
              </div>
              <div className={`${styles['col_4']} align-self-center`}>
                <p className="fs-16 fw-semibold">{item.name}</p>
              </div>
              <div className={`${styles['col_5']} align-self-center`}>
                <p className="fs-16 fw-semibold">{item.role}</p>
              </div>
              <div className={`${styles['col_6']} align-self-center`}>
                <p className="fs-16 fw-semibold">{item.decisionDate}</p>
              </div>
              <div className={`${styles['col_2']} align-self-center`}>
                <p className="fs-16 fw-semibold">{item.processingDays}</p>
              </div>
              <div className={`${styles['col_1']} align-self-center`}>
                <p
                  className={`${
                    item.status === 'Accepted'
                      ? styles['accepted']
                      : styles['declined']
                  } fs-16 fw-semibold `}
                >
                  {item.status}
                </p>
              </div>
            </div>
          ))}
        </div>
      </DashboardLayout>
    </div>
  )
}

export default RolesList
