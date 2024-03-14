import React from 'react'
import DashboardLayout from '../../Companydashboard'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { Dropdown } from 'react-bootstrap'

const HeadingsList = {
  columns: [
    { heading: 'Search Start Date' },
    { heading: 'Name' },
    { heading: 'Role' },
    { heading: 'Decision Date' },
    { heading: 'Processing days' },
    { heading: 'Status' },
  ],
}

const DataList = {
  columns: [
    { value: 'Nov 01, 2023' },
    { value: 'Ana Alvarez' },
    { value: 'Chief Financial Officer (CFO)' },
    { value: 'Jan 06, 2024' },
    { value: '67' },
    { value: 'Accepted' },
  ],
}

const RolesList = () => {
  return (
    <div>
      <DashboardLayout>
        <div className={`${styles['act-list-head']} px-5`}>
          <div className={styles['act-dashboard-content']}>
            <HeadingComponent title="History" />
          </div>
          <div className="btn-drop-down d-flex gap-3 ">
            <Dropdown>
              <Dropdown.Toggle variant="" className={` border-black p-2 m-1`}>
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
        <div className="container">
          <div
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
          </div>
        </div>
      </DashboardLayout>
    </div>
  )
}

export default RolesList
