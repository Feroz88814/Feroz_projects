import React , { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./leadership.module.scss";
import { Row, Col, Container } from "react-bootstrap";
import Image from "next/image";

import patterTop from "../../../../public/images/svg/Capaup.svg";
import patterBottom from "../../../../public/images/svg/Capadown.svg";

gsap.registerPlugin(ScrollTrigger);

const LeadershipHub = ({ heading }: any) => {
  useEffect(() => {
    // GSAP animation
    gsap.from(".gsp-sheading span", {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: ".gsp-sheading",
        start: "bottom 100%", // Adjust the start position as needed
      },
    });

    gsap.from(".gsp-spara p", {
      opacity: 0,
      y: 80,
      stagger: 0.3,
      duration: 1,
      delay: 1.4,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: ".gsp-spara",
        start: "bottom 100%", // Adjust the start position as needed
      },
    });
  }, []);

  return (
    <section className="act-bgradial act-section120 act-overflow">
      <div className={`${styles.act_pattern} ${styles.act_pattern_rightTop}`}>
        <Image src={patterTop} alt="pattern top" />
      </div>
      <Container>
        <Row>
          <Col xl={{ span: 11, offset: 1 }}>
            <div className={styles.act_grid2}>
              <h2 className={`${styles.act_sectionheading} h2 mb-0 gsp-sheading`}>
                  <span>You are worth</span>{" "}
                  <span>more than you think</span>
              </h2>
              <div className={`${styles.act_contentlist} gsp-spara`}>
                <p>
                  Leaders lack time to find jobs. Networking is hard.{" "}
                  <span className="act-textgradient--pri fw-semibold">
                    Reliance on search firms
                  </span>{" "}
                  is inefficient.
                </p>
                <p>
                  Leaders{" "}
                  <span className="act-textgradient--pri fw-semibold">
                    need market data
                  </span>{" "}
                  about their pay, performance, and opportunities.
                </p>
                <p>
                  Leaders need to{" "}
                  <span className="act-textgradient--pri fw-semibold">
                    maximize their earning
                  </span>{" "}
                  while at the top of their career.
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
      <div className={`${styles.act_pattern} ${styles.act_pattern_bottomLeft}`}>
        <Image src={patterBottom} alt="pattern Down" />
      </div>
    </section>
  );
};

export default LeadershipHub;
