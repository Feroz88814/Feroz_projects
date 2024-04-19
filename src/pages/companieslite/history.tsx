import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../Companydashboard'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { Dropdown, Form } from 'react-bootstrap'
import BackIcon from '../../Components/Common/BackIcon'
import Link from 'next/link'
import { getShortlistedhistory } from '../api/companiesLite'
import { formatDate } from '../../Components/Common/Methods'

const RolesList = () => {
  const router = useRouter()

  const [history, setHistory] = useState<any>()
  useEffect(() => {
    getShortlistedhistory().then((res: any) => {
      if (res?.data?.status) {
        setHistory(res?.data?.data)
      }
    })
  }, [])

  const handlePrevStep = () => {
    router.push('/companieslite/roleslist')
  }
  const [checkedYears, setCheckedYears] = React.useState<string[]>([])
  console.log(checkedYears)
  const handleCheckboxChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, checked } = event.target
    if (checked) {
      setCheckedYears((prevCheckedYears) => [...prevCheckedYears, value])
    } else {
      setCheckedYears((prevCheckedYears) =>
        prevCheckedYears.filter((year) => year !== value),
      )
    }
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
              <Dropdown.Menu style={{ minWidth: '170px' }} className="p-3">
                <Form className="fs-18">
                  <Form.Check
                    type="checkbox"
                    label="2024"
                    value="2024"
                    // checked={selectedItems.includes('Option 1')}
                    onChange={handleCheckboxChange}
                  />
                  <Form.Check
                    type="checkbox"
                    className="mt-3 "
                    label="2023"
                    value="2023"
                    // checked={selectedItems.includes('Option 2')}
                    onChange={handleCheckboxChange}
                  />
                  <Form.Check
                    type="checkbox"
                    className="mt-3"
                    label="2022"
                    value="2022"
                    // checked={selectedItems.includes('Option 3')}
                    onChange={handleCheckboxChange}
                  />
                  <Form.Check
                    type="checkbox"
                    className="mt-3"
                    label="2021"
                    value="2021"
                    // checked={selectedItems.includes('Option 3')}
                    onChange={handleCheckboxChange}
                  />
                </Form>
              </Dropdown.Menu>
            </Dropdown>
            <div>
              <Link
                href="/companieslite/executive?modal=true"
                className="act-btn act-btn-primary fs-14"
              >
                Start New Search
              </Link>
            </div>
          </div>
        </div>
        <div className={`${styles['history-table']} px-5 mb-4`}>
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
          {history?.map((item: any, index: number) => (
            <div
              key={index}
              className={`${styles['history-table-body']} d-flex`}
            >
              <div className={`${styles['col_3']} align-self-center`}>
                <p className="fs-16 fw-semibold">
                  {item.search_start_date
                    ? formatDate(item.search_start_date)
                    : '--'}
                </p>
              </div>
              <div className={`${styles['col_4']} align-self-center`}>
                <p className="fs-16 fw-semibold">{item.name || '--'}</p>
              </div>
              <div className={`${styles['col_5']} align-self-center`}>
                <p className="fs-16 fw-semibold">{item.role}</p>
              </div>
              <div className={`${styles['col_6']} align-self-center`}>
                <p className="fs-16 fw-semibold">
                  {item.decision_date ? formatDate(item.decision_date) : '--'}
                </p>
              </div>
              <div className={`${styles['col_2']} align-self-center`}>
                <p className="fs-16 fw-semibold">
                  {item.processing_days || '--'}
                </p>
              </div>
              <div className={`${styles['col_1']} align-self-center`}>
                <p
                  className={`${
                    item.status === 'Accepted' ||
                    item.status === 'Offer Accepted'
                      ? styles['accepted']
                      : item.status === 'Declined'
                        ? styles['declined']
                        : ''
                  } fs-16 fw-semibold `}
                >
                  {item.status || '--'}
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
