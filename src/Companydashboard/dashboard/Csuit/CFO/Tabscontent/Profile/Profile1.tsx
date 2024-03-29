import React from 'react'
import ProfileHead from '../../Profilehead'
import styles from '../../Tabsdasboard/tabsdashboard.module.scss'
import TotalExprience from '../../Tabsdasboard/Totalexp'

const Profile1 = () => {

  const totalExprienceData = [
    { name: 'CityBase', companyType: 'Fintech, 2021-present', location: 'Buffalo, New York', experience: 1},
    { name: 'Tesla', companyType: 'Consulting,2021-present', location: 'Buffalo, New York', experience:  3},
    { name: 'Accenture', companyType: 'Auto Manufacture', location: 'Buffalo, New York', experience: 2},
    { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
    // { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
    // { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
    // { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
    // { name: 'IBM', companyType: 'Technology,2021-present', location: 'Buffalo, New York', experience: 1},
  ];
  console.log(totalExprienceData, "hello");
  return (
    <div>
      <div className={`${styles['act-flex-inline']}`}>
        <ProfileHead
          title="James Chapman"
          subTitle="Chief Financial Officer"
          email="jameschapman@meditech.org"
        />
      </div>
      <div className="m-4">
        <TotalExprience companiesData12={totalExprienceData} />
      </div>
    </div>
  )
}

export default Profile1
