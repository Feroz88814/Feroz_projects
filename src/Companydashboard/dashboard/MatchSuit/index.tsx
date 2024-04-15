import React, { useState } from 'react'
import DashboardLayout from '../..'
import { useRouter } from 'next/router'
import TableHeading from '../../Common/tableheading'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import TableContent from '../Csuit/Pagecontent/tablecontent'

const MatchSuit = ({ userData }: any) => {
  const router = useRouter()
  console.log('anil', userData)
  const [filterData, setFilterData] = useState<any>([]) // State to hold the filtered data

  const handleViewSearch = () => {
    router.push(`/companieslite/currentsearch`)
  }

  const handleFilterChange = (filteredData: any) => {
    console.log('Filtered Data:', filteredData)
    setFilterData(filteredData)
  }
  console.log(filterData, 'aaaaa')
  return (
    <div>
      <DashboardLayout>
        <div className={styles['act-table-head']}>
          <TableHeading
            title={
              userData && userData[0]?.searchdata
                ? `Matched ${
                    filterData.length > 0
                      ? filterData &&
                        filterData[0]?.searchdata?.candidate_role
                          .match(/\(([^)]+)\)/)[1]
                          .trim()
                      : userData &&
                        userData[0]?.searchdata?.candidate_role
                          .match(/\(([^)]+)\)/)[1]
                          .trim()
                  } (${
                    filterData.length > 0
                      ? filterData[0]?.users.length
                      : userData[0]?.users.length
                  })`
                : `No data available`
            }
            handlesearch={handleViewSearch}
            industryData={userData}
            filterData={filterData}
            onFilterChange={handleFilterChange}
          />
        </div>

        <TableContent
          userData={filterData.length > 0 ? filterData : userData}
        />
      </DashboardLayout>
    </div>
  )
}

export default MatchSuit
