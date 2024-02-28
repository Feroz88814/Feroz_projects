import React from 'react'
import HeadingComponent from '../../Common/Title'
import NavBarGroup from '../navbarGroup'
import styles from "../../dashboardLayout.module.scss";
import PanelCard from '../panelCard';

const SalaryContent = () => {
  const panelCardData = [
    { title: 'Revenue/Salary', number: 4.5, containerId: 'chartdiv1' },
    { title: 'Employee/Salary', number: 8.2,  containerId: 'chartdiv2'  },
    { title: 'Profit/Salary', number: 8.2, containerId: 'chartdiv3' },
  ];
  return (
    <div className="act-border-rec">
      <div className="act-flexVr justify-content-lg-between">
        <HeadingComponent title="Salary Ratios" subTitle={true} />
        <NavBarGroup />
      </div>
      <div className={styles['act-panelcards-group']}>
        {panelCardData.map((card, index) => (
          <PanelCard key={index} title={card.title} number={card.number} containerId={card.containerId} />
        ))}
      </div>
    </div>
  )
}

export default SalaryContent
