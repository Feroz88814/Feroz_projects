import React from 'react';
import styles from "./navbarGroup.module.scss";

interface BarDataItem {
    text: string;
    className?: string;
  }

const barData: BarDataItem[] = [
  {
    text: 'Median',
  },
  {
    text: 'Yours',
    className: 'act-recbox--sec'
  },
  {
    text: '90th',
    className: 'act-recbox--thric'
  }
]


export const NavBarGroup = () => {
  return (
    <ul className={styles['act-navbarbox-list']}>
      {barData.map((item, index) => (
        <li key={index} className={styles['act-navbarbox-list__item']}>
          <div className={`${styles['act-recbox']} ${(item.className as string) && styles[item.className as string]}`}></div>
          <span className={`${styles['act-navbarbox-list__txt']} fw-medium`}>{item.text}</span>
        </li>
      ))}
    </ul>
  )
}

export default NavBarGroup;
