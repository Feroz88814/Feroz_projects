import { useState, useEffect, useRef } from 'react';
import styles from './AnimatedText.module.scss';

interface AnimatedTextProps {
  texts: string[];
  onInView: () => void;
}

const AnimatedText: React.FC<AnimatedTextProps> = ({ texts, onInView }) => {
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const animatedTextRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Copy the current value of animatedTextRef.current to a variable
            const currentRefValue = animatedTextRef.current;

            // Call the onInView callback when the target section is in view
            onInView();

            // Start the text change interval
            const interval = setInterval(() => {
              setCurrentTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
            }, 2500); // Change text every 5 seconds (adjust as needed)

            return () => {
              // Use the variable in the cleanup function
              if (currentRefValue) {
                observer.unobserve(currentRefValue);
              }
              clearInterval(interval);
            };
          }
        });
      },
      { threshold: 0.5 } // Adjust the threshold as needed
    );

    if (animatedTextRef.current) {
      observer.observe(animatedTextRef.current);
    }

    return () => {
      // eslint-disable-next-line react-hooks/exhaustive-deps
      const currentRefValue = animatedTextRef.current;
      if (currentRefValue) {
        observer.unobserve(currentRefValue);
      }
    };
  }, [texts, onInView]);

  return (
    <div ref={animatedTextRef} className={`${styles.animatedText}`}>
      <div className={`${styles.textItem} act-textgradient--slide`}>
        {texts[currentTextIndex]}
        <span className={styles.after}></span>
      </div>
    </div>
  );
};

export default AnimatedText;
