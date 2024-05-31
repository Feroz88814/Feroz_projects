import React, { useState } from 'react'
import DashboardLayout from '../..'
import { useRouter } from 'next/router'
import TableHeading from '../../Common/tableheading'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import TableContent1 from '../Csuit/Pagecontent/tableContent1'
import ModalContent from '../Csuit/CFO/Preferences/ModalContent'
import settingsIcon from '../../../../public/images/svg/dashboard/settings.svg'
import Image from 'next/image'

const MatchSuit = ({ userData, setReload, setLoading }: any) => {
  const router = useRouter()
  const [filterData, setFilterData] = useState<any>([]) // State to hold the filtered data

  const handleViewSearch = () => {
    router.push(`/companieslite/currentsearch`)
  }

  const handleFilterChange = (filteredData: any) => {
    console.log('Filtered Data:', filteredData)
    setFilterData(filteredData)
  }

  const [show, setShow] = useState(false)
  const handleShow = () => setShow(true)
  const handleClose = () => setShow(false)
  // const [loading, setLoading] = useState(false)

  return (
    <div>
      <DashboardLayout>
        {userData && (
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
            <div
              className="act-btn act-border act-border-gray me-3"
              onClick={handleShow}
            >
              <Image src={settingsIcon} alt="download icon" />
              <span>Preferences</span>
            </div>
          </div>
        )}
        <TableContent1
          userData={filterData.length > 0 ? filterData : userData}
          setReload={setReload}
        />
      </DashboardLayout>
      <ModalContent
        show={show}
        handleClose={handleClose}
        userData={userData?.[0]?.searchdata}
        setLoading={setLoading}
      />
    </div>
  )
}

export default MatchSuit
