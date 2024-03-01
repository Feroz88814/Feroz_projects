import React from 'react'
// import Image from 'next/image'
import { CustomDropdown } from '../../../../Companydashboard/customDropdown'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'
// import searchImg from '../../../../../public/images/dashboard/search_icon.png'
const PageContent = (props: any) => {
  const { data } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const [industry, setIndustry] = React.useState<any>()

  return (
    <>
      <div className={`${styles['custom-dropdown']} m-4`}>
        <h4 className="fs-20 fw-semibold mt-5">C-Suite Leaders</h4>
        <CustomDropdown
          values={industry}
          // placeholder={
          //   <>
          //     <Image
          //       src={searchImg}
          //       alt="Search Icon"
          //       width={20}
          //       height={20}
          //       className="m-2"
          //     />
          //   </>
          // }
          onChange={(selected: any) => {
            setIndustry(selected)
          }}
          options={options}
        />
      </div>
    </>
  )
}

export default PageContent
