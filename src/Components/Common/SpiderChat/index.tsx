import React from 'react';
import styles from './spiderChat.module.scss';
import Image from 'next/image';
import Spider from '../../../../public/images/spider-chart.svg';
import center from '../../../../public/images/svg/slider-knob.svg';
import Horizon from '../../../../public/images/svg/Horizontal.svg';

interface Option {
  label: string;
}

interface TextPosition {
  left: number;
  top: number;
  textAngle: number;
}

const SpiderChat: React.FC<{ options: Option[] }> = ({ options }) => {
  const imageRef = React.useRef<HTMLImageElement>(null);
  const [textPositions, setTextPositions] = React.useState<TextPosition[]>([]);

  React.useEffect(() => {
    const calculateTextPositions = () => {
      if (imageRef.current) {
        const octagonCenterX = imageRef.current.offsetWidth / 2;
        const octagonCenterY = imageRef.current.offsetHeight / 2;
        const radius = octagonCenterX;

        const angleIncrement = (2 * Math.PI) / options.length;

        const positions = options.map((_, index) => {
          const angle = angleIncrement * index - Math.PI / 2; // Adjusted angle calculation
          const x = octagonCenterX + radius * Math.cos(angle);
          const y = octagonCenterY + radius * Math.sin(angle);
          const textAngle = (angle * 180) / Math.PI; // Convert radians to degrees
          return { left: x, top: y, textAngle };
        });

        setTextPositions(positions);
      }
    };
    calculateTextPositions();
    window.addEventListener('resize', calculateTextPositions);

    return () => {
      window.removeEventListener('resize', calculateTextPositions);
    };
  }, [options]);

  return (
    <div className={styles.web_chart}>
      <div className="position-relative">
        <Image
          className={styles.web_chart_web}
          ref={imageRef}
          src={Spider}
          alt="chart"
          width={327}
          height={327}
        />
        {textPositions.map((position, index) => (
          <React.Fragment key={index}>
            {options[index] && (
              <Image
                style={{ transform: `rotate(${position.textAngle}deg)` }}
                width={138}
                src={Horizon}
                alt=""
                className={styles.web_chart_pointer}
              />
            )}
          </React.Fragment>
        ))}
        <Image
          src={center}
          alt=""
          className={styles.web_chart_center}
          width={20}
          height={20}
        />

        {textPositions.map((position, index) => {
          let translate = '';
          if (position.textAngle < 90 || position.textAngle > 270)
            translate = 'translate(-100%, -50%)';
          else if (position.textAngle === 90) translate = 'translate(-50%, -100%)';
          else if (position.textAngle === 270) translate = 'translate(-50%, 0)';
          else translate = 'translate(0, -50%)';

          return (
            <p
              key={index}
              style={{
                left: `${position.left}px`,
                top: `${position.top}px`,
                transform: translate, // Corrected translation
              }}
              className={styles.web_chart_option}
            >
              {options[index]?.label}
            </p>
          );
        })}
      </div>
    </div>
  );
};

export default SpiderChat;
