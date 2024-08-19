import React, { useRef, useEffect } from 'react'
import Image from 'next/image'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from '../../JobPreferences/jobpreference.module.scss'
import Logo from '../../../public/images/svg/full_logo.svg'
import { useRouter } from 'next/router'
import { Container } from 'react-bootstrap'
import axios from 'axios'
import { base_url } from '../api/base'
import Link from 'next/link'
import { isuserLoggedIn } from '../../Components/Common/Methods'
import Head from 'next/head'

function JobQuestions({ data, error }: any) {
  gsap.registerPlugin(ScrollTrigger)

  const textRef1 = useRef(null)
  const textRef2 = useRef(null)
  const textRef3 = useRef(null)

  const router = useRouter()

  const handleClick = () => {
    router.push('/jobPreference/Questions') // Navigate to another page
  }

  useEffect(() => {
    if (!isuserLoggedIn()) {
      router.push('/login')
    }
    if (textRef1.current && textRef2.current && textRef3.current) {
      const tl = gsap.timeline()

      // Set initial opacity and position for all text elements
      gsap.set([textRef1.current, textRef2.current, textRef3.current], {
        opacity: 0,
      })

      // Fade in text 1
      tl.to(textRef1.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
        // transformOrigin: 'center center',
        // top: '50%',
        // left: '50%',
        // y: '-50%',
        // x: '-50%',
      })

      // Fade out text 1 and stay text 2 for 2 seconds
      tl.to(textRef1.current, {
        opacity: 0,
        duration: 1, // Duration of the fade-out animation
      }).to(textRef2.current, {
        left: -40,
        top: 0,
        x: 0,
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power2.inOut', // Duration of the fade-in animation
      })

      // Move text 2 to top left and fade in text 3
      tl.to(textRef2.current, {
        textAlign: 'left', // Set text-align to left
        duration: 1, // Duration of the movement
        // top: '20%',
        // left: 0,
        left: '50%',
        x: 0,
        top: '50%',
        y: '-50%',
        fontSize: '56px',
        delay: 2,
        onComplete: () => {
          gsap.set(textRef2.current, { textAlign: 'left' }) // Reset transform property
        },
      }).to(textRef3.current, {
        opacity: 1,
        duration: 1, // Duration of the fade-in animation
      })
    }
  }, [isuserLoggedIn()])

  if (error) {
    return (
      <h1 className="text-center w-100 h-100 my-5">
        something went wrong please refresh the page
      </h1>
    )
  }
  return (
    <div>
      <section className={styles.job_banner}>
        {/* className='position-relative h-100' */}
        <Head>
          <title>Actualized | Job Preferences</title>
        </Head>
        <Container>
          <Link href="/executive-dashboard/dashboard">
            <Image src={Logo} alt="logo" />
          </Link>

          <div className={styles.job_banner_txt}>
            <h1
              ref={textRef1}
              className="h1"
              dangerouslySetInnerHTML={{ __html: data?.title }}
            />
            {/* What are your
              <br /> <span>desired specifications</span>
              <br /> for your upcoming job?
            </h1> */}
          </div>

          {/* Text 2 */}
          <div className={`${styles.job_banner_txt} ${styles.snd_txt}`}>
            <h1
              ref={textRef2}
              className="h1"
              dangerouslySetInnerHTML={{
                __html: `
        <p class="fs-20 text-black-50 p-2" style="letter-spacing: normal;">
          ${data?.subContent}
        </p>
        ${data?.onboardingOption[0][0]?.text_content}
      `,
              }}
            />
          </div>

          {/* Text 3 */}
          <div className={`${styles.job_banner_txt} ${styles.thrd_txt}`}>
            <div ref={textRef3}>
              <p>
                {/* Let us help you find opportunities that maximize the value of
                your career. */}
                {data?.onboardingOption[0][1]?.text_content}
              </p>
              <button
                onClick={handleClick}
                type="button"
                className="act-btn act-btn-primary fs-16"
              >
                Continue
              </button>
            </div>
          </div>
        </Container>
      </section>
    </div>
  )
}

export default JobQuestions
export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/job-preferences`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
