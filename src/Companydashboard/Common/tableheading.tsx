import React from 'react'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import { Dropdown } from 'react-bootstrap'
import BackIcon from '../../Components/Common/BackIcon'
const TableHeading = ({
  title,
  handlesearch,
  industryData = [],
  filterData = [],
  onFilterChange,
}: any) => {
  const handleClick = () => {
    handlesearch()
  }
  console.log(industryData, 'Industry Data', filterData)

  const allIndustries: string[] = []
  industryData.forEach((item: any) => {
    item.users.forEach((user: any) => {
      if (user.answersData && Array.isArray(user.answersData)) {
        user.answersData.forEach((answer: any) => {
          if (
            answer &&
            answer.answer_type === 'workedInindustry' &&
            Array.isArray(answer.answer)
          ) {
            allIndustries.push(...answer.answer)
          }
        })
      }
    })
  })

  const uniqueIndustries = [...new Set(allIndustries)]
  console.log(uniqueIndustries, 'Unique Industries')

  const handleFilterChange = (selectedIndustry: string) => {
    console.log('Selected Industry:', selectedIndustry) // Log the selected industry
    if (selectedIndustry === 'all') {
      onFilterChange(industryData)
    } else {
      // Filter the data based on selected industry
      const filteredData = industryData.map((item: any) => {
        const filteredUsers = item.users.filter(
          (user: any) =>
            user.answersData &&
            user.answersData.some(
              (answer: any) =>
                answer.answer_type === 'workedInindustry' &&
                answer.answer &&
                answer.answer.includes(selectedIndustry),
            ),
        )
        return { ...item, users: filteredUsers }
      })

      console.log('Filtered Data:', filteredData)

      onFilterChange(filteredData)
    }
  }

  return (
    <>
      <div className={styles['act-dashboard-content']}>
        <div className="d-flex align-items-center gap-2">
          <BackIcon strokeColor="#000000" />
          <h1 className="act-dashboard-heading fw-semibold">{title}</h1>
        </div>
      </div>
      <div className="btn-drop-down d-flex gap-3 mx-5 ">
        <Dropdown className="txt-blue-50 fw-semibold">
          <Dropdown.Toggle
            variant=""
            className={`${styles['act-dropdown-content']} border-black p-2 m-1 fw-semibold`}
          >
            All Selectors
          </Dropdown.Toggle>
          <Dropdown.Menu className="fs-16 ">
            <Dropdown.Item
              key="all"
              className="txt-blue-50 fw-semibold"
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
