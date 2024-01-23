import React from 'react';
import Slider from 'rc-slider';
import Tooltip from 'rc-tooltip';
import 'rc-slider/assets/index.css';
import 'rc-tooltip/assets/bootstrap.css';

interface RangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
  // eslint-disable-next-line no-unused-vars
  onChange: (value: number | number[]) => void;
}

const RangeSlider: React.FC<RangeSliderProps> = ({ min, max, value, onChange }) => {
    const marks = {
      [min]: min,
      [max]: max,
    };
  
    const handleSliderChange = (newValue: number | number[]) => {
      onChange(newValue);
    };
  
    const tipFormatter = (value: number) => {
      return `$${value}`; // Customize the tooltip content as needed
    };
  
    return (
      <div style={{ margin: '20px' }}>
        <Slider
          min={min}
          max={max}
          value={value}
          onChange={handleSliderChange}
          marks={marks}
          tipFormatter={null} // Set tipFormatter to null as it's handled by the Tooltip
          handle={(props: { value: number; }) => (
            <Tooltip
              placement="top"
              overlay={tipFormatter(props.value)}
              overlayInnerStyle={{ minHeight: 'auto' }}
              visible={true} // You can control the visibility based on your requirements
            >
              <span></span>
            </Tooltip>
          )}
        />
      </div>
    );
  };
  
  export default RangeSlider;
