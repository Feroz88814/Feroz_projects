import React from 'react'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { Dropdown } from 'react-bootstrap'
const TableHeading = ({ title, handlesearch }: any) => {
  const handleClick = () => {
    handlesearch('1')
  }
  return (
    <>
      <div className={styles['act-dashboard-content']}>
        <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
      </div>
      <div className="btn-drop-down d-flex gap-3  mx-5 ">
        <Dropdown>
          <Dropdown.Toggle
            variant=""
            className={`${styles['act-dropdown-content']} border-black p-2 m-1`}
          >
            All Selectors
          </Dropdown.Toggle>
          <Dropdown.Menu>
            <Dropdown.Item href="#">Energy</Dropdown.Item>
            <Dropdown.Item href="#">Material Capital & Goods</Dropdown.Item>
            <Dropdown.Item href="#">Financial Services</Dropdown.Item>
          </Dropdown.Menu>
        </Dropdown>

        <div>
          <button
            type="submit"
            className="act-btn act-btn-primary fs-12"
            value="search"
            onClick={handleClick}
          >
            View Current Searches
          </button>
        </div>
      </div>
    </>
  )
}

export default TableHeading
