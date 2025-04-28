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
  ...rest
}: any) => {
  const [isActive, setIsActive] = useState(false)
  const onMouseDown = () => setIsActive(true)
  const onMouseUp = () => setIsActive(false)
  const onMouseLeave = () => setIsActive(false)

  let bg = 'transparent'
  if (isFocused) bg = '#eee'
  if (isActive) bg = '#B2D4FF'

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

const ValueContainer = ({ children, ...props }: any) => {
  const filteredChildren =
    children[0] && Array.isArray(children[0])
      ? [
          children[0].filter(
            (child: any) => child?.props?.data?.value !== 'Select All',
          ),
          children[1],
        ]
      : children

  return (
    <components.ValueContainer {...props}>
      {filteredChildren}
    </components.ValueContainer>
  )
}

export default function MultiSelect({
  options,
  setSelectedvalues,
  selectedvalues,
  isClearable,
  placeholder,
}: any) {
  const safeSelectedValues = Array.isArray(selectedvalues) ? selectedvalues : []
  const allOptions = options.filter((opt: any) => opt.value !== 'Select All')
  const allSelected = safeSelectedValues.length === allOptions.length

  const displayValue = allSelected
    ? [...allOptions, { value: 'Select All', label: 'Select All' }]
    : safeSelectedValues

  const handleChange = (selected: any) => {
    const allOptions = options.filter((opt: any) => opt.value !== 'Select All')
    const isSelectAllInSelected = selected.some(
      (opt: any) => opt.value === 'Select All',
    )
    const isSelectAllInCurrent = safeSelectedValues.length === allOptions.length

    const withoutSelectAll = selected.filter(
      (opt: any) => opt.value !== 'Select All',
    )

    if (isSelectAllInSelected && !isSelectAllInCurrent) {
      setSelectedvalues(allOptions)
    } else if (!isSelectAllInSelected && isSelectAllInCurrent) {
      setSelectedvalues([])
    } else {
      setSelectedvalues(withoutSelectAll)
    }
  }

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
      value={displayValue}
      isMulti
      closeMenuOnSelect={false}
      isClearable={isClearable}
      hideSelectedOptions={false}
      onChange={handleChange}
      options={options}
      components={{
        Option: InputOption,
        ValueContainer, // Use custom ValueContainer
      }}
      styles={{
        menu: (provided) => ({ ...provided, zIndex: 9999 }),
        placeholder: (provided) => ({
          ...provided,
          color: '#04102B',
          fontWeight: '500',
        }),
      }}
    />
  )
}
