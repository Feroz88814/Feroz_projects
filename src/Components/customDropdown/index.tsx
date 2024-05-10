import React, { useState } from 'react'
import Select from 'react-dropdown-select'
import styles from './dropdown.module.scss'

export const CustomDropdown = (props: any) => {
  const [isFocused, setIsFocused] = useState(false)

  const handleFocus = () => {
    setIsFocused(true)
  }

  const updateLabel = () => {
    if (props.values) setIsFocused(props.values?.length !== 0)
    else setIsFocused(false)
  }

  React.useEffect(() => {
    updateLabel()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [props.values, props.values?.length])

  const handleBlur = () => {
    updateLabel()
  }

  const [text, setText] = useState('')

  React.useEffect(() => {
    if (text.length > 0 && props.values?.length === 0) setIsFocused(true)
  }, [text])

  return (
    <div
      className={`${styles['floating-label-select']} ${
        styles['act-dropdownlg']
      } ${props?.className} ${isFocused ? styles.active : ''} cust-drop`}
    >
      <Select
        {...props}
        placeholder=" "
        onDropdownOpen={handleFocus}
        onDropdownClose={handleBlur}
        handleKeyDownFn={(e) => setText(e.state.search)}
      />
      {(props.values === undefined ||
        props.values?.length === 0 ||
        props.labelShow) && (
        <label
          htmlFor="floatingInput"
          className={`fs-20 ${styles['act-dropdownlg__label']}  ${styles.label} customlabel`}
        >
          {props?.placeholder || 'Select an option'}
        </label>
      )}
    </div>
  )
}
