/* eslint-disable no-unused-vars */
import React from 'react';
import Slider from 'rc-slider';
import Tooltip from 'rc-tooltip';
import 'rc-slider/assets/index.css';
import 'rc-tooltip/assets/bootstrap.css';
// import customHandleImage from '../../../../public/images/svg/slider-knob.svg';

interface RangeSliderProps {
  min: number;
  max: number;
  value: [number, number];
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
    <div className="act-rcslider-box">
      <Slider
        min={min}
        max={max}
        value={value}
        step={100}
        onChange={handleSliderChange}
        marks={marks}
        styles={{
          rail: {
            background:
              'linear-gradient(180deg, #FFF 29.41%, #9FABC0 152%)',
            height: 12,
          },
          track: {
            background: '#336CDC',
            height: 12,
          },
          handle: {
            borderColor: 'transparent',
            height: 28,
            width: 28,
            marginLeft: 6,
            marginTop: -9,
            backgroundColor: 'black',
            opacity: 1,
          },
        }}
        tipFormatter={null}
        handle={(props: { value: number }) => (
          <Tooltip
            placement="top"
            overlay={tipFormatter(props.value)}
            overlayInnerStyle={{ minHeight: 'auto' }}
            visible={true}
          >
            <span>{props.value}</span>
          </Tooltip>
        )}
      />
    </div>
  );
};

export default RangeSlider;
