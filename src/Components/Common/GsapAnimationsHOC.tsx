// GsapAnimationsHOC.tsx
import React, { useEffect, FC, ReactNode } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// interface AnimatedComponentProps {
//   // Define any additional props your WrappedComponent might receive
// }

export interface AnimationConfig {
  targetClass: string;
  animationProps: gsap.TweenVars;
}

interface GsapAnimationsHOCProps {
  animationConfigs: AnimationConfig[];
  children: ReactNode;
}

const GsapAnimationsHOC: FC<GsapAnimationsHOCProps> = ({ animationConfigs, children }) => {
  useEffect(() => {
    animationConfigs.forEach((config) => {
      gsap.from(config.targetClass, {
        ...config.animationProps,
        scrollTrigger: {
          trigger: config.targetClass,
          start: "top 60%", // Adjust the start position as needed
        },
      });
    });
  }, [animationConfigs]);

  return <>{children}</>;
};

export default GsapAnimationsHOC;
