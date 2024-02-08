import React, { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../JobPreferences/jobpreference.module.scss'
import Logo from '../../../public/images/svg/full_logo.svg'



function index() {
    gsap.registerPlugin(ScrollTrigger)

    const textRef1 = useRef(null);
  const textRef2 = useRef(null);
  const textRef3 = useRef(null);

  useEffect(() => {
    if (textRef1.current && textRef2.current && textRef3.current) {
      const tl = gsap.timeline();

      // Set initial opacity for all text elements
      gsap.set([textRef1.current, textRef2.current, textRef3.current], { opacity: 0 });

      // Fade in text 1
      tl.to(textRef1.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
      });

      // Fade out text 1 and fade in text 2
      tl.to(textRef1.current, {
        opacity: 0,
        duration: 1, // Duration of the fade-out animation
      }).to(textRef2.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
      });

      // Fade out text 2 and fade in text 3
      tl.to(textRef2.current, {
        opacity: 0,
        duration: 1, // Duration of the fade-out animation
      }).to(textRef3.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
      });
    }
  }, []);

    return (
        <>
            <section className={styles.job_banner}>
                <a href='#'><Image src={Logo} alt="logo" /></a>
                {/* <div className={styles.job_banner_txt}>
                    <h1 className='h1' >What are your<br/> <span>desired specifications</span><br/> for your upcoming job?</h1>
                    <div>
                        <h1 className='h1'> Actualized will connect you
to <br/> <span>opportunities that align<br/> with your preferences.</span></h1>
                    </div>
                </div> */}

                <div className={styles.job_banner_txt} ref={textRef1}>
                    <h1 className='h1' >What are your<br/> <span>desired specifications</span><br/> for your upcoming job?</h1>
                </div>

                {/* Text 2 */}
                <div className={styles.job_banner_txt} ref={textRef2}>
                    <h1 className='h1'> Actualized will connect you to <br/> <span>opportunities that align<br/> with your preferences.</span></h1>
                </div>

                {/* Text 3 */}
                <div className={styles.job_banner_txt} ref={textRef3}>
                    <h1>This is text 3</h1>
                </div>

                
            </section>
        </>
    )
}

export default index