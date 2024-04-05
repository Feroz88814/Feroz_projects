import React from 'react'
import DashboardLayout from '../..'
import { useRouter } from 'next/router'
import TableHeading from '../../Common/tableheading'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
// import TableContent from '../Csuit/Pagecontent/tablecontent'
import TableContent1 from '../Csuit/Pagecontent/tableContent1'

const MatchSuit = (userData: any) => {
    const router = useRouter()
    console.log("anil", userData?.userData);
    const handleViewSearch = () => {
        router.push(`/companieslite/roleslist`)
    }
    return (
        <div>
            <DashboardLayout>
                <div
                    className={styles['act-table-head']}
                >
                    <TableHeading
                        title={`Matched ${userData?.userData && userData?.userData[0]?.searchdata?.candidate_role} (${userData?.userData && userData?.userData[0]?.users.length})`}
                        handlesearch={handleViewSearch}
                    />

                </div>

                {/* <TableContent userData={userData?.userData} /> */}
                <TableContent1 />
            </DashboardLayout>
        </div>
    )
}

export default MatchSuit
