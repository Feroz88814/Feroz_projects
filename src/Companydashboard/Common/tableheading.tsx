import React, { useState } from 'react'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { Dropdown } from 'react-bootstrap'
import BackIcon from '../../Components/Common/BackIcon'
import { useRouter } from 'next/router'
const TableHeading = ({
  title,
  industryData = [],
  // filterData = [],
  onFilterChange,
  // handleRefresh,
  // isRefreshing,
}: any) => {
  const allIndustries: string[] = []
  industryData.forEach((item: any) => {
    item.users.forEach((user: any) => {
      if (user.answersData && Array.isArray(user.answersData)) {
        user.answersData.forEach((answer: any) => {
          if (answer && answer.answer_type === 'industry') {
            allIndustries.push(answer.answer)
          }
        })
      }
    })
  })
  const uniqueIndustries = [...new Set(allIndustries)]

  const [selectedItem, setSelectedItem] = useState('All Sectors')
  const handleFilterChange = (selectedIndustry: string) => {
    if (selectedIndustry === 'all') {
      onFilterChange(industryData)
      setSelectedItem('All Sectors')
    } else {
      const filteredData = industryData.map((item: any) => {
        const filteredUsers = item.users.filter(
          (user: any) =>
            user.answersData &&
            user.answersData.some(
              (answer: any) =>
                answer.answer_type === 'industry' &&
                answer.answer &&
                answer.answer.includes(selectedIndustry),
            ),
        )
        return { ...item, users: filteredUsers }
      })
      onFilterChange(filteredData)
      setSelectedItem(selectedIndustry.replace(/_/g, ' '))
    }
  }

  const router = useRouter()
  const handlePrevStep = () => {
    router.push('/companieslite/currentsearch')
  }

  return (
    <>
      <div className={styles['act-dashboard-content']}>
        <div className="d-flex justify-content-between align-items-center w-100 mt-3">
          <div className="d-flex align-items-center gap-2">
            <BackIcon
              strokeColor="#000000"
              className={styles.act_backBtn}
              onClick={handlePrevStep}
            />
            <h1 className="act-dashboard-heading fs-26 fw-semibold mb-0">{title}</h1>
          </div>
          {/* <p onClick={handleRefresh} >
            <span className={isRefreshing ? styles.spinIcon : ''}>🔄</span> Refresh
          </p> */}
        </div>

      </div>
      {uniqueIndustries.length > 0 && <div className="btn-drop-down d-flex gap-3 mx-lg-3  mt-lg-0 mt-4">
        <Dropdown className={`txt-blue-50 fw-semibold ${styles.drop_down_mb_css}`}>
          <Dropdown.Toggle
            variant=""
            className={`${styles['act-dropdown-content']} ${styles.buttonIssue_fix} border-black fw-semibold`}
          >
            {selectedItem}
          </Dropdown.Toggle>
          <Dropdown.Menu className={`fs-16 dropdown-style ${styles.drop_down_menu_mb}`}>
            <Dropdown.Item
              key="all"
              className={`txt-blue-50 fw-semibold`}
              onClick={() => handleFilterChange('all')}
            >
              All
            </Dropdown.Item>
            {uniqueIndustries.map((industry: string, index: number) => (
              <Dropdown.Item
                key={index}
                className="txt-blue-50 fw-semibold"
                onClick={() => handleFilterChange(industry)}
              >
                {industry.replace(/_/g, ' ')}
              </Dropdown.Item>
            ))}
          </Dropdown.Menu>
        </Dropdown>
      </div>}
    </>
  )
}

export default TableHeading
