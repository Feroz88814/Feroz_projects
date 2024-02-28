import React from 'react'
import HeadingComponent from '../../Common/Title'
import NavBarGroup from '../navbarGroup'
import styles from '../../dashboardLayout.module.scss'
import PanelCard from '../panelCard'

const CompensationContent = () => {
  const panelCardData = [
    { title: 'Base/Total Compensation', number: 4.5, containerId: 'chartCompen1'},
    { title: 'Bonus/Total Compensation', number: 8.2,  containerId: 'chartCompen2'},
    { title: 'Stock/Total Compensations', number: 8.2, containerId: 'chartCompen3'},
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

export default CompensationContent
