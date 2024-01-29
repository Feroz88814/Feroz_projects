// pages/onboarding/ceo.tsx
import React from 'react';
import styles from './Onboarding.module.scss';
import Image from 'next/image'
import animateGif from "../../../public/images/onboarding/animatevideo.gif";
import Logovertical from "../../../public/images/svg/logo-v.svg";


const Leftvideo: React.FC = () => {
  return (
    <div className={`${styles.act_gifcontainer} act-giftwrap`}>
      <div className={styles.act_logoCenter}>
        <Image src={Logovertical} alt="logo vertical" />
      </div>
      <div className={styles.act_gifcontainer__wrap}>
        <Image className={`${styles.act_gifFig} act-imgfit d-block`} priority={true} src={animateGif} alt="animate gif image" />
      </div>
    </div>
  );
};

export default Leftvideo;
