import { useState } from 'react'
import Select, { components } from 'react-select'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'

const InputOption = ({
  getStyles,
  isDisabled,
  isFocused,
  isSelected,
  children,
  innerProps,
  selectedvalues,
  ...rest
}: any) => {
  const [isActive, setIsActive] = useState(false)
  const onMouseDown = (e: any) => {
    if (isCheckboxDisabled && !isSelected) {
      e.preventDefault()
    } else {
      setIsActive(true)
    }
  }
  const onMouseUp = () => setIsActive(false)
  const onMouseLeave = () => setIsActive(false)

  let bg = 'transparent'
  if (isFocused) bg = '#eee'
  if (isActive) bg = '#B2D4FF'

  const isCheckboxDisabled = selectedvalues?.length >= 3 && !isSelected

  const style = {
    alignItems: 'baseline',
    backgroundColor: bg,
    display: 'flex',
    gap: 12,
    color: '#04102B',
    fontWeight: 500,
    fontSize: 18,
    borderTop: '1px solid #EAEAEA',
  }

  const props = {
    ...innerProps,
    onMouseDown,
    onMouseUp,
    onMouseLeave,
    style,
  }

  return (
    <components.Option
      {...rest}
      isDisabled={isDisabled}
      isFocused={isFocused}
      isSelected={isSelected}
      getStyles={getStyles}
      innerProps={props}
    >
      <input
        type="checkbox"
        checked={isSelected}
        disabled={isCheckboxDisabled}
        style={{
          width: '40px !important',
          height: '40px !important',
          border: '2px solid blue !important',
        }}
      />
      {children}
    </components.Option>
  )
}

export default function CompanyMultiSelect({
  options,
  setSelectedvalues,
  selectedvalues,
  isClearable,
  placeholder,
}: any) {
  return (
    <Select
      placeholder={
        placeholder ? (
          <p className="txt-gray">{placeholder}</p>
        ) : (
          'Select Options'
        )
      }
      classNamePrefix="multi-select"
      className={`${styles['multi-select-ui']}`}
      value={selectedvalues}
      isMulti
      closeMenuOnSelect={false}
      isClearable={isClearable}
      hideSelectedOptions={false}
      onChange={(options) => {
        if (Array.isArray(options)) {
          if (options.length <= 3) {
            setSelectedvalues(options)
          }
        }
      }}
      options={options}
      components={{
        Option: (props) => (
          <InputOption {...props} selectedvalues={selectedvalues} />
        ),
      }}
      styles={{
        // Fixes the overlapping problem of the component
        menu: (provided) => ({ ...provided, zIndex: 9999 }),
        placeholder: (provided) => ({
          ...provided,
          color: '#04102B',
          fontWeight: 500,
        }),
      }}
    />
  )
}
