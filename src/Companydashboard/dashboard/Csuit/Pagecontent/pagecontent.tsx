import React from 'react'
// import Image from 'next/image'
import { CustomDropdown } from '../../../../Companydashboard/customDropdown'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'

// import searchImg from '../../../../../public/images/dashboard/search_icon.png'
const PageContent = (props: any) => {
  const { data, handleChange, selected, heading } = props

  const rawOptions = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => el.items?.trim(),
  )

  const uniqueOptions = Array.from(new Set(rawOptions))

  const options = uniqueOptions.map((item) => ({ value: item, label: item }))

  const [industry, setIndustry] = React.useState<any>(
    selected ? selected : undefined,
  )

  return (
    <>
      <div className={`${styles['custom-dropdown']}`}>
        <h4 className="fs-20 fw-semibold mt-5">{heading}</h4>
        <CustomDropdown
          values={industry}
          onChange={(selected: any) => {
            setIndustry(selected)
            handleChange(selected)
          }}
          options={options}
          custIcon={true}
          className={`${styles.custom_drop_down_css_mb}`}
        />
      </div>
    </>
  )
}

export default PageContent
