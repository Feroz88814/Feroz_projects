import React from 'react'
import { useState, useEffect, useCallback } from 'react'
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
        readOnly
      />
      {children}
    </components.Option>
  )
}

// Custom ValueContainer to hide selected values from the input
const CustomValueContainer = ({ children, ...props }: any) => {
  return (
    <components.ValueContainer {...props}>
      {React.Children.map(children, (child) =>
        child && child.type === components.Input ? child : null
      )}
    </components.ValueContainer>
  );
};

export default function CompaniesSelect({
  options,
  setSelectedvalues,
  selectedvalues,
  loading,
  disabled,
  placeholder
}: any) {
  const [showAllSelected, setShowAllSelected] = useState(false)
  const [internalSelected, setInternalSelected] = useState<any[]>([])

  // Sync internal state when selectedvalues prop changes
  useEffect(() => {
    console.log('🔍 CompaniesSelect - selectedvalues prop changed:', selectedvalues);
    if (Array.isArray(selectedvalues)) {
      setInternalSelected(selectedvalues)
    } else {
      setInternalSelected([])
    }
  }, [selectedvalues]);

  // Function to handle tag removal
  const handleRemoveTag = useCallback((valueToRemove: string) => {
    console.log('🔍 Removing tag:', valueToRemove);
    const updatedValues = internalSelected.filter(
      (option: any) => option.value !== valueToRemove
    )
    setInternalSelected(updatedValues)
    setSelectedvalues(updatedValues) // Update parent state
  }, [internalSelected, setSelectedvalues])

  // Function to handle clear all
  const handleClearAll = useCallback(() => {
    console.log('🗑️ Clearing all selected companies');
    setInternalSelected([])
    setSelectedvalues([]) // Update parent state
    setShowAllSelected(false) // Reset show all state
  }, [setSelectedvalues])

  // Handle select change
  const handleChange = useCallback((selectedOptions: any) => {
    console.log('🔍 Select onChange called with:', selectedOptions);
    
    // Ensure we always have an array
    const newSelected = Array.isArray(selectedOptions) ? selectedOptions : []
    
    // Update internal state immediately for responsive UI
    setInternalSelected(newSelected)
    
    // Update parent state
    setSelectedvalues(newSelected)
  }, [setSelectedvalues])

  // Determine which tags to show
  const displayTags = showAllSelected 
    ? internalSelected 
    : internalSelected.slice(0, 5)

  // Check if we have more than 5 selected companies
  const hasMoreThanFive = internalSelected.length > 5
  const hiddenCount = internalSelected.length - 5

  return (
    <div>
      {/* React Select Component */}
      <Select
        styles={{
          menu: (provided) => ({ ...provided, zIndex: 9999 }),
          control: (provided) => ({
            ...provided,
            minHeight: '58px',
            opacity: disabled ? 0.6 : 1,
          }),
        }}
        placeholder={loading ? "Loading companies..." : placeholder}
        classNamePrefix="multi-select"
        value={internalSelected}
        isMulti
        closeMenuOnSelect={false}
        hideSelectedOptions={false}
        onChange={handleChange}
        options={options}
        isDisabled={disabled || loading}
        isLoading={loading}
        components={{
          Option: InputOption,
          ValueContainer: CustomValueContainer,
        }}
      />

      {/* Selected Tags Display Below Input */}
      {internalSelected.length > 0 && (
        <div className="mt-3">
          {/* Header with count and clear all button */}
          <div className="d-flex justify-content-between align-items-center mb-2">
            <h6 className="fw-semibold mb-0">
              Selected Companies ({internalSelected.length})
            </h6>
            <button
              type="button"
              onClick={handleClearAll}
              className="btn btn-outline-danger btn-sm"
              style={{
                fontSize: '12px',
                padding: '2px 8px',
                border: '1px solid #dc3545',
              }}
            >
              <i className="bi bi-x-circle me-1"></i>
              Clear All
            </button>
          </div>

          <div className="d-flex flex-wrap gap-2">
            {/* Display first 5 tags (or all if showAllSelected is true) */}
            {displayTags.map((option: any) => (
              <div
                key={option.value}
                className="selectedTag d-inline-flex align-items-center gap-2 px-3 py-2 rounded-pill"
                style={{
                  background: 'linear-gradient(#fff, #fff) padding-box, linear-gradient(90deg, #ff4d4d, #a64dff) border-box',
                  border: '1px solid transparent',
                }}
              >
                <span 
                  className="label fw-semibold"
                  style={{
                    background: 'linear-gradient(90deg, #ff4d4d, #a64dff)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  {option.label}
                </span>
                <button
                  type="button"
                  onClick={() => handleRemoveTag(option.value)}
                  className="border-0 bg-transparent p-0"
                  style={{
                    cursor: 'pointer',
                    fontSize: '14px',
                    color: '#444',
                    fontWeight: 800,
                    width: '16px',
                    height: '16px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  ✕
                </button>
              </div>
            ))}
            
            {/* Show count badge when more than 5 companies are selected */}
            {hasMoreThanFive && !showAllSelected && (
              <button
                type="button"
                onClick={() => setShowAllSelected(true)}
                className="selectedTag d-inline-flex align-items-center px-3 py-2 rounded-pill border-0"
                style={{
                  background: 'linear-gradient(90deg, #ff4d4d, #a64dff)',
                  cursor: 'pointer',
                }}
              >
                <span className="text-white fw-semibold">
                  +{hiddenCount} more
                </span>
              </button>
            )}
          </div>

          {/* Show Less and Clear All buttons when all tags are displayed */}
          {hasMoreThanFive && showAllSelected && (
            <div className="mt-2 d-flex justify-content-between align-items-center">
              <button
                type="button"
                onClick={() => setShowAllSelected(false)}
                className="btn btn-link p-0 text-decoration-none"
                style={{
                  color: '#2968e4',
                  fontSize: '14px',
                  fontWeight: 600,
                }}
              >
                <i className="bi bi-chevron-up me-1"></i>
                Show less
              </button>
              
              <button
                type="button"
                onClick={handleClearAll}
                className="btn btn-outline-danger btn-sm"
                style={{
                  fontSize: '12px',
                  padding: '2px 8px',
                  border: '1px solid #dc3545',
                }}
              >
                <i className="bi bi-x-circle me-1"></i>
                Clear All
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}