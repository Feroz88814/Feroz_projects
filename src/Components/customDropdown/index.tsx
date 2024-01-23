import React, { useState } from 'react'
import Select from 'react-dropdown-select'
import styles from './dropdown.module.scss'
export const CustomDropdown = (props: any) => {
  const [isFocused, setIsFocused] = useState(false)

  const handleFocus = () => {
    setIsFocused(true)
  }

  React.useEffect(() => {
    setIsFocused(!!props.value)
  }, [props.value])

  const handleBlur = () => {
    setIsFocused(!!props?.value)
  }

  return (
    <div
      className={`${styles['floating-label-select']} ${
        isFocused ? styles.active : ''
      } cust-drop`}
    >
      <Select
        {...props}
        placeholder=" "
        onDropdownOpen={() => handleFocus()}
        onDropdownClose={() => handleBlur()}
      />
      <label htmlFor="floatingInput" className={`fs-20 ${styles.label}`}>
        {props?.placeholder || 'Select an option'}
      </label>
    </div>
  )
}
