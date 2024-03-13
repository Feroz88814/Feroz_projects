import React from 'react';
import HeadingComponent from '../Common/Title';
import styles from './portfolio.module.scss';

const TotalExperience = ({ experience }: any) => {
  // Example values for the number of companies worked


  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={styles['act-panelhead-row']}>
        <HeadingComponent title="Total Experience as a Chief Financial Officer" subTitle={true} />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{experience} Yrs</b>
        </span>
      </div>
    </div>
  );
};

export default TotalExperience;
