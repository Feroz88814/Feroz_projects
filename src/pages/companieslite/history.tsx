import React, { useEffect, useState } from 'react'
import DashboardLayout from '../../Companydashboard'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { Dropdown, Form } from 'react-bootstrap'
import BackIcon from '../../Components/Common/BackIcon'
import Link from 'next/link'
import { getShortlistedhistory } from '../api/companiesLite'
import {
  formatDate,
  numberOfDaysCalc,
  useWindowSize,
} from '../../Components/Common/Methods'
import { Gatekeeper } from '../../Components/Common/GateKeeper'
import Left from '../../../public/images/svg/left.svg'
import Image from 'next/image'
import Head from 'next/head'
const RolesList = () => {
  const router = useRouter()

  const [history, setHistory] = useState<any>()
  const [filterData, setFilterData] = useState<any>(history)
  useEffect(() => {
    getShortlistedhistory().then((res: any) => {
      if (res?.data?.status) {
        setHistory(res?.data?.data)
      }
    })
  }, [])
  const uniqueYears: Set<number> = new Set()
  history &&
    history?.forEach((va: any) => {
      const dateObj = new Date(va?.search_start_date)
      uniqueYears.add(dateObj.getFullYear())
    })
  const years: number[] = Array.from(uniqueYears)

  const handlePrevStep = () => {
    router.push('/companieslite/roleslist')
  }
  const [checkedYears, setCheckedYears] = React.useState<any[]>([])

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

  useEffect(() => {
    const yearFiltered: any = []
    if (checkedYears.length > 0) {
      history &&
        history?.map((va: any) => {
          const getdate = new Date(va?.search_start_date).getFullYear()
          if (checkedYears.includes(getdate.toString())) {
            yearFiltered.push(va)
          }
        })
      setFilterData(yearFiltered)
    } else {
      setFilterData(history)
    }
  }, [checkedYears, history])
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  return (
    <div>
      <Gatekeeper>
        <Head>
          <title>Actualized | History</title>
        </Head>
        <DashboardLayout>
          <div className={`${styles['act-list-head']} px-3`}>
            <div className={styles.act_backBtn} onClick={handlePrevStep}>
              <BackIcon />
            </div>
            <div className={styles['act-dashboard-content']}>
              <HeadingComponent title="History" />
            </div>
            <div className="btn-drop-down1 d-flex gap-3 ">
              <Dropdown className="d-flex">
                <Dropdown.Toggle
                  variant=""
                  className={` border-black m-1`}
                  style={{ padding: '0 20px' }}
                >
                  All Time
                </Dropdown.Toggle>
                <Dropdown.Menu
                  style={{ minWidth: '170px', marginTop: '10px' }}
                  className={styles.dropdowwn}
                >
                  <Form className="fs-18">
                    {years &&
                      years?.map((item: any, index: any) => (
                        <div key={index}>
                          <Form.Check
                            type="checkbox"
                            label={item}
                            value={item}
                            onChange={handleCheckboxChange}
                          />
                        </div>
                      ))}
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
          <div className={`${styles['history-table']} px-3 mb-4`}>
            <div className={`${styles['history-table-head']} `}>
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
              <div className={`${styles['col_3']} align-self-center`}>
                <p className="fs-16 fw-semibold text-center">Status</p>
              </div>
            </div>

            {isDesktop &&
              filterData?.map((item: any, index: number) => (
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
                      {item.decision_date
                        ? formatDate(item.decision_date)
                        : '--'}
                    </p>
                  </div>
                  <div className={`${styles['col_2']} align-self-center`}>
                    <p className="fs-16 fw-semibold text-center">
                      {(item.decision_date &&
                        item.search_start_date &&
                        numberOfDaysCalc(
                          new Date(item.search_start_date),
                          new Date(item.decision_date),
                        )) ||
                        1}
                    </p>
                  </div>
                  <div className={`${styles['col_3']} align-self-center`}>
                    <p
                      className={`${
                        item.status === 'Offer Accepted'
                          ? styles['accepted']
                          : item.status === 'Declined'
                            ? styles['declined']
                            : ''
                      } fs-16 fw-semibold text-center `}
                    >
                      {item?.status === 'Inprogress'
                        ? 'In Progress'
                        : item?.status === 'Declined'
                          ? 'Offer Declined'
                          : item?.status === 'Decline'
                            ? 'Request Declined'
                            : item?.status || '--'}
                    </p>
                  </div>
                </div>
              ))}
            {!isDesktop &&
              filterData?.map((item: any, index: number) => (
                <div className={`${styles.bodymain}`} key={index}>
                  <div className="flex flex-column">
                    <div className={`align-self-center`}>
                      <p className="fs-16 fw-semibold">{item.name || '--'}</p>
                    </div>
                    <div className={`align-self-center`}>
                      <h4 className="fs-16">
                        {(() => {
                          const start = item.role.indexOf('(')
                          const end = item.role.indexOf(')')
                          return start !== -1 && end !== -1
                            ? item.role.substring(start + 1, end)
                            : ''
                        })()}
                      </h4>
                    </div>
                    <div className={` align-self-center pt-3`}>
                      <h5
                        className="fs-16 fw-semibold"
                        style={{ margin: '0px' }}
                      >
                        Search Start Date:
                        <span style={{ display: 'block' }}>
                          {item.search_start_date
                            ? formatDate(item.search_start_date)
                            : '--'}
                        </span>
                      </h5>
                    </div>
                  </div>
                  <div className={styles.view}>
                    <div className={`align-self-center`}>
                      <p
                        className={`${
                          item.status === 'Accepted' ||
                          item.status === 'Offer Accepted'
                            ? styles['accepted']
                            : item.status === 'Declined'
                              ? styles['declined']
                              : ''
                        } fs-16 fw-semibold `}
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        {item.status || '--'}
                      </p>
                    </div>
                    <div className={styles.viewDetails}>
                      <h6
                        className={`flex align-item-center fs-16 fw-semibold`}
                        style={{ whiteSpace: 'nowrap', margin: '0px' }}
                      >
                        <Link
                          href={`/companieslite/currentsearch#${item?.search_id}`}
                        >
                          View details{' '}
                          <span>
                            <Image src={Left} alt="" />
                          </span>
                        </Link>
                      </h6>
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </DashboardLayout>
      </Gatekeeper>
    </div>
  )
}

export default RolesList
