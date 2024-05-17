import React from 'react'
// import Image from 'next/image'
import { CustomDropdown } from '../../../../Companydashboard/customDropdown'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'

// import searchImg from '../../../../../public/images/dashboard/search_icon.png'
const PageContent = (props: any) => {
  const { data, handleChange, selected } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const [industry, setIndustry] = React.useState<any>(
    selected ? selected : undefined,
  )

  return (
    <>
      <div className={`${styles['custom-dropdown']} m-4`}>
        <h4 className="fs-20 fw-semibold mt-5">C-Suite Leaders</h4>
        <CustomDropdown
          values={industry}
          onChange={(selected: any) => {
            console.log('raju', selected)
            setIndustry(selected)
            handleChange(selected)
          }}
          options={options}
          custIcon={true}
        />
      </div>
    </>
  )
}

export default PageContent
