// components/DashboardLayout/Header.js
import React from 'react'
import styles from '../Common/ExistingUser.module.scss'
import EditIcon from '../../../public/images/SalaryComparison/edit-icon.svg'
import Link from 'next/link'
import Image from 'next/image'
const ExistinguserTitle = () => {
  return (
    <div className={`${styles.newFeatureBox} comparisonHeading p-4`}>
      <div className={styles.newFeatureLeft}>
        <div className={styles.badge}>
          <span className={styles.badgeText}>NEW FEATURE!</span>
        </div>

        <p
          className="mb-1"
          dangerouslySetInnerHTML={{
            __html:
              'You can now compare your salary against companies you select.This paid <br/> feature delivers personalized insights to help you make smarter decisions.',
          }}
        ></p>

        <small className={styles.note}>
          Note: The list is as per Actualized’s database of companies only.
        </small>
      </div>
      <Link href="/executive-dashboard/salarycomparison" className='text-decoration-none'>
        <button className={styles.ctaBtn}>
          Personalized Salary Comparison <Image src={EditIcon} alt="edit" width={16} height={16}/>
        </button>
      </Link>
    </div>
  )
}

export default ExistinguserTitle
