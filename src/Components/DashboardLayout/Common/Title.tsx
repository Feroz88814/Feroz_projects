import React from 'react';
import styles from '../../DashboardLayout/dashboard/dashboard.module.scss';
import router from 'next/router';
import BackIcon from '../../Common/BackIcon';

// Functional Component Example
const HeadingComponent = ({ title, subTitle, chartTitle, backButton } : any) => {
  const handlePrevStep = () => {
      router.push('/buildprofile')
  }
  return (
    <>
      {subTitle ? <h3 className='fs-26 fw-semibold mb-0 act-leadtitle'>{title}</h3> :  (
        chartTitle ? (
          <h4 className={`${styles['act-charts-heading']} fw-semibold`}>{title}</h4>
        ) : ( 
            <h1 className='act-dashboard-heading fw-semibold mb-0'>  
              {backButton ? <div className={styles.act_backBtn} onClick={handlePrevStep}>
                <BackIcon strokeColor="#000000" />
              </div> : null }
            {title}
            </h1>) )}
    </>
  );
};

export default HeadingComponent;
