import { useState, useEffect } from 'react';
import styles from './AnimatedText.module.scss';

interface AnimatedTextProps {
  texts: string[];
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ texts }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
    }, 5000); // Change text every 5 seconds (adjust as needed)

    return () => clearInterval(interval);
  }, [texts]);

  return (
    <div className={`${styles.animatedText}`}>
      <div className={`${styles.textItem} act-textgradient--slide`}>
        {texts[currentTextIndex]}
        <span className={styles.after}></span>
      </div>
    </div>
  );
};

export default AnimatedText;
