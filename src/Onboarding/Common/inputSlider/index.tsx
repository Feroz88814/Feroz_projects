import { useState } from 'react';
import styles from './inputSlider.module.scss';

function InputRange({ minValue, maxValue }: any) {
  const [value, setValue] = useState(0);

  const getBackgroundSize = () => {
    return { backgroundSize: `${(value * 100) / maxValue}% 100%` };
  };

  return (
    <div>
      <div className={styles.range}>
        <div className={styles.valueDisplay} style={{ left: `calc(${(value * 100) / maxValue}%)` }}>
          <span className='fs-14'>{value}</span>
        </div>
        <input
          defaultValue={value}
          type="range"
          min={minValue}
          max={maxValue}
          step={10}
          onChange={(e) => setValue(Number(e.target.value))}
          style={getBackgroundSize()}
        />
      </div>
      <div className="d-flex justify-content-between">
        <span>{minValue}</span>
        <span>{maxValue}</span>
      </div>
    </div>
  );
}

export default InputRange;
