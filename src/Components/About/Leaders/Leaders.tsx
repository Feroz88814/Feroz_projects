import React, { useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { Container } from 'react-bootstrap'
import Image from 'next/image'
import linkedin from '../../../../public/images/About/linkedin.svg'
import styles from './leaders.module.scss'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

function Leaders({ teamcards, heading }: any) {
  useEffect(() => {
    gsap.from('.gsp-main span', {
      y: 50,
      opacity: 0,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-main',
        start: 'top 80%', // Adjust the start position as needed
      },
    })

    // GSAP animation
    gsap.from('.gsp-team-wrap .gsp-team', {
      opacity: 0,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsp-team-wrap',
        start: 'top 80%', // Adjust the start position as needed
      },
    })
  }, [])

  return (
    <section className={`${styles.leaders} act-section100 gsp-main`}>
      <Container>
        <h2
          className="h2 txt-primary fw-medium mb-4 pb-md-0 pb-3 offset-xl-1 col-xl-6 gsap-blockhead"
          dangerouslySetInnerHTML={{ __html: heading }}
        />
        <div className={`${styles.leader_grid} gsp-team-wrap`}>
          {teamcards?.map((teams: any, index: any) => (
            <div key={index} className={`${styles.leader_card} gsp-team`}>
              {/* <div className={styles.bg_shape}> */}
              <div>
                <Image
                  className="w-100 h-auto"
                  width={150}
                  height={150}
                  src={
                    teams?.image ||
                    'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7'
                  }
                  alt=""
                  objectFit="cover"
                />
              </div>
              <div className={`${styles.leader_card_body}`}>
                <div>
                  <div className={styles['leader-cardes-left']}>
                    <p className="fs-20 fw-medium">{teams.title}</p>
                    {teams?.linkedIn && (
                      <Link href={teams?.linkedIn} target="_blank">
                        <Image
                          className={`${styles['act-linkdinIcon']}`}
                          src={linkedin}
                          alt="Linkdin icon"
                        />
                      </Link>
                    )}
                  </div>
                  <p className={`${styles.leader_card_des} fs-16 fw-reg mt-1`}>
                    {teams.designation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default Leaders
