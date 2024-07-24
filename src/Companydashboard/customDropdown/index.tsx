import React, { useState } from 'react'
import Select from 'react-dropdown-select'
import styles from './dropdown.module.scss'
import Image from 'next/image'
import searchImg from '../../../public/images/dashboard/search_icon.png'
export const CustomDropdown = (props: any) => {
  const [isFocused, setIsFocused] = useState(false)
  const { custIcon } = props
  const handleFocus = () => {
    setIsFocused(true)
  }

  React.useEffect(() => {
    setIsFocused(!!props.values)
  }, [props.values])

  const handleBlur = () => {
    setIsFocused(!!props?.values)
  }

  return (
    <div
      className={`${styles['floating-label-select']} ${
        styles['act-dropdownlg']
      } ${props?.className} ${isFocused ? styles.active : ''} cust-drop ${
        custIcon ? 'cust-icon' : ''
      }`}
    >
      {custIcon && (
        <div style={{ top: '-10px' }} className="position-absolute">
          <Image
            src={searchImg}
            alt="Search Icon"
            className="mt-4"
            width={20}
            height={20}
          />
        </div>
      )}

      <Select
        {...props}
        placeholder=""
        className="mx-0 width-mb-css fs-20"
        onDropdownOpen={() => handleFocus()}
        onDropdownClose={() => handleBlur()}
        isSearchable={true}
        isLoading={true}
      />
      <label
        htmlFor="floatingInput"
        className={`fs-20 ${styles['act-dropdownlg__label']}  ${styles.label} customlabel mx-0`}
      >
        {props?.placeholder || ''}
      </label>
    </div>
  )
}
