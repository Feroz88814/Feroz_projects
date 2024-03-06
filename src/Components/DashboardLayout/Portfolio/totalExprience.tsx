import React, {  } from 'react';
import HeadingComponent from '../Common/Title';
import styles from './portfolio.module.scss';
import Pie from './Svg';

const TotalExperience = ({ experience }: any) => {
  
  const percentages = [15, 35, 20, 25]; // Example percentages for each circle
  const gradientColors = [["#112C60", "#06132C"], ["#DEE3FB", "#C2CCFF"], ["#7192F1", "#4065CE"], ["#214B9C", "#214B9C"]];
  return (
    <div className="act-border-rec act-border-rec--space">
      <div className={styles['act-panelhead-row']}>
        <HeadingComponent
          title="Total Experience as a Chief Financial Officer"
          subTitle={true}
        />
        <span className={`${styles['act-experience']} txt-blue-40`}>
          <b>{experience} Yrs</b>
        </span>
      </div>

      <div className="mt-md-5">
        {/* <MySVGComponent /> */}
        <Pie percentages={percentages} gradientColors={gradientColors} />
      </div>
    </div>
  );
};

export default TotalExperience;
