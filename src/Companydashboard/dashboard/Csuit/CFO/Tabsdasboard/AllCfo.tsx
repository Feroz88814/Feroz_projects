import React, { useState } from 'react'
import CustomTabs from '../../../../Common/customTabs'
import styles from './tabsdashboard.module.scss'
import ProfileContent from '../Tabscontent/Profile/Profile1'


const AllCfo = (props: any) => {



  const [activeTab, setActiveTab] = useState<string>(props?.userData && props?.userData[0]?.shortlisted_id || '');
  console.log(props.userData, "handleOffer")
  // React.useEffect(() => {
  //   const params = {
  //     key: "shortlisted_status",
  //     value: "Accepted"
  //   };
  //   shortlistedCompany(params).then((res: any) => {
  //     setUser(res?.data?.data);
  //     setActiveTab(res && res?.data?.data[0]?.shortlisted_id || '');
  //   });
  // }, []);

  const handleTabSelect = (shortlistedId: string) => {
    setActiveTab(shortlistedId)
  }


  return (
    <>   {props.userData ? <div className={`${styles['act-tabs-grid']}`}>

      <CustomTabs tabsData={props.userData} onTabSelect={handleTabSelect} />

      <div className={`${styles['act-cardtab-content']} col-md-8`}>
        <ProfileContent activeTab={activeTab} user={props.userData} />
      </div>
    </div> : <p className='d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 '>NO DATA FOUND</p>}
    </>
  )
}
export default AllCfo
