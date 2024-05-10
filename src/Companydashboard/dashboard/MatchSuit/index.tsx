import React, { useState } from 'react'
import DashboardLayout from '../..'
import { useRouter } from 'next/router'
import TableHeading from '../../Common/tableheading'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import TableContent1 from '../Csuit/Pagecontent/tableContent1'

const MatchSuit = ({ userData, setReload }: any) => {
  const router = useRouter()
  const [filterData, setFilterData] = useState<any>([]) // State to hold the filtered data

  const handleViewSearch = () => {
    router.push(`/companieslite/currentsearch`)
  }

  const handleFilterChange = (filteredData: any) => {
    console.log('Filtered Data:', filteredData)
    setFilterData(filteredData)
  }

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

        <TableContent1
          userData={filterData.length > 0 ? filterData : userData}
          setReload={setReload}
        />
      </DashboardLayout>
    </div>
  )
}

export default MatchSuit
