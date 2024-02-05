import { useState } from 'react'
import Select, { components } from 'react-select'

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

  // styles
  let bg = 'transparent'
  if (isFocused) bg = '#eee'
  if (isActive) bg = '#B2D4FF'

  const style = {
    alignItems: 'center',
    backgroundColor: bg,
    display: 'flex ',
    gap: 12,
    color: '#04102B',
    fontWeight: 500,
    fontSize: 20,
    borderTop: '1px solid #EAEAEA',
  }

  // prop assignment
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
        style={{ width: '20px', height: '20px' }}
      />
      {children}
    </components.Option>
  )
}

const allOptions = [
  { value: 'option 1', label: 'option 1' },
  { value: 'option 2', label: 'option 2' },
  { value: 'option 3', label: 'option 3' },
  { value: 'option 4', label: 'option 4' },
]

export default function MultiSelect() {
  const [selectedOptions, setSelectedOptions] = useState<any[]>([])

  return (
    <Select 
      placeholder="Select Options"
      classNamePrefix='multi-select'
      value={selectedOptions}
      isMulti
      closeMenuOnSelect={false}
      hideSelectedOptions={false}
      onChange={(options) => {
        if (Array.isArray(options)) {
          setSelectedOptions(options.map((opt: any) => opt))
        }
      }}
      options={allOptions}
      components={{
        Option: InputOption,
      }}
    />
  )
}
