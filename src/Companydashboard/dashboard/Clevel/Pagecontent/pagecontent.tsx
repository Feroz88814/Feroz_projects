import React from 'react'
// import StepComponent from '../../Common/StepComponent'
import { CustomDropdown } from '../../../../Companydashboard/customDropdown'
import styles from '../../../../Companydashboard/dashboard/dashboard.module.scss'
import { faSearch } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
const PageContent = (props: any) => {
  const { data } = props

  const options = data?.onboardingOption[0]?.onboading_dropdown?.map(
    (el: any) => ({ value: el.items, label: el.items }),
  )

  const [industry, setIndustry] = React.useState<any>()

  return (
    <>
      <div className={`${styles['custom-dropdown']} `}>
        <h5>C-Suite Leaders</h5>
        <CustomDropdown
          placeholder={
            <>
              <FontAwesomeIcon
                icon={faSearch}
                className={styles.searchIcon}
                style={{ height: '16px', width: '16px' }} // Adjust height and width as needed
              />
            </>
          }
          values={industry}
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
