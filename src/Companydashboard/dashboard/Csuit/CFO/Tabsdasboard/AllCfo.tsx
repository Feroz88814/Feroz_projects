import React, {useState } from 'react'
import CustomTabs from '../../../../Common/customTabs'
import styles from './tabsdashboard.module.scss'
import ProfileContent from '../Tabscontent/Profile/Profile1'
import { shortlistedCompany } from '../../../../../pages/api/companiesOnboarding'


const AllCfo = (props: any) => {
  console.log('---AllCfo--', props.data)


  const [activeTab, setActiveTab] = useState<string>('');
  const [user, setUser] = React.useState<any>([]);
  React.useEffect(() => {
    const params = {
      key: "shortlisted_status",
      value: "Accepted"
    };
    shortlistedCompany(params).then((res: any) => {
      setUser(res?.data?.data);
      setActiveTab(res && res?.data?.data[0]?.shortlisted_id)
    });
  }, []);
  console.log("aaaaaaa", user);
  const handleTabSelect = (shortlistedId: string) => {
    console.log(`Selected tab index: ${shortlistedId}`)
    setActiveTab(shortlistedId)
  }


  return (
    <div className={`${styles['act-tabs-grid']}`}>
      <CustomTabs tabsData={user} onTabSelect={handleTabSelect} />
      {/* tabs cntent */}
      <div className={`${styles['act-cardtab-content']} col-md-8`}>
        <ProfileContent activeTab={activeTab} user={user} />
      </div>
    </div>
  )
}
export default AllCfo
