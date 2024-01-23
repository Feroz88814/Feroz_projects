// pages/onboarding/ceo/Step1.tsx
import React, {useState} from 'react';
import StepComponent from '../../Common/StepComponent';
import SpeedoMeter from "../../../Components/Common/SpeedMeter";
import styles from '../../Common/Onboarding.module.scss';
import RangeSlider from '../../../Components/Common/rangeInput';


const Step2: React.FC = () => {
  const heading = 'My companys annual revenue is:';
  const description = 'Annual revenue is one of the factors to compare the size or your role with the market.';


  const [sliderValue, setSliderValue] = useState<[number, number]>([0, 80]);

  // Update the type here to match the expected type in RangeSlider
  const handleSliderChange = (value: number | number[]) => {
    setSliderValue(value as [number, number]);
  };
  
  return (

    <div className={styles.act_stepsgrid}>
        <div>
            <StepComponent heading={heading} description={description} />   
            <div>
                <RangeSlider min={50}
                    max={1000}
                    value={sliderValue}
                    onChange={handleSliderChange} />
            </div>
        </div>
        <div className=''>
            <SpeedoMeter />
        </div>
    </div>
)};

export default Step2;
