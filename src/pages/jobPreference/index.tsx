import React, { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../JobPreferences/jobpreference.module.scss'
import Logo from '../../../public/images/svg/full_logo.svg'
import { useRouter } from 'next/router';



function index() {
    gsap.registerPlugin(ScrollTrigger)

    const textRef1 = useRef(null);
    const textRef2 = useRef(null);
    const textRef3 = useRef(null);

  useEffect(() => {
    if (textRef1.current && textRef2.current && textRef3.current) {
      const tl = gsap.timeline();

      // Set initial opacity and position for all text elements
      gsap.set([textRef1.current, textRef2.current, textRef3.current], { opacity: 0 });

      // Fade in text 1
      tl.to(textRef1.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
      });

      // Fade out text 1 and stay text 2 for 2 seconds
      tl.to(textRef1.current, {
        opacity: 0,
        duration: 1, // Duration of the fade-out animation
      }).to(textRef2.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
        top: 0,
        left: 0,
        delay: 1,
        fontSize: '16px', // Decrease font size for textRef2
         // Delay text 2 for 2 seconds
      });

      // Move text 2 to top left and fade in text 3
      tl.to(textRef2.current, {
        textAlign: 'left', // Set text-align to left
        duration: 1, // Duration of the movement
        top: 0,
        left: 0,
        
        onComplete: () => {
          gsap.set(textRef2.current, { textAlign: 'left', transform: 'unset' }); // Reset transform property
        }
      }).to(textRef3.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
      });
    }
  }, []);

  const router = useRouter();

  const handleClick = () => {
    router.push('/jobPreference/Questions'); // Navigate to another page
  };

    return (
        <>
            <section className={styles.job_banner}>
                <a href='#'><Image src={Logo} alt="logo" /></a>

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

                <button onClick={handleClick}>Continue</button>
            </section>
        </>
    )
}

export default index