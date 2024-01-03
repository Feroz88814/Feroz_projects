import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./LeadershipHub/leadership.module.scss";
import { Row, Col, Container } from "react-bootstrap";
import Image from "next/image";
import brandLogo from "../../../public/images/svg/blueLogo.svg";

gsap.registerPlugin(ScrollTrigger);

const YourData: React.FC = () => {
  const logoRef = useRef(null);
  const textRef = useRef(null);

  useEffect(() => {
    if (logoRef.current && textRef.current) {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: textRef.current,
          start: "top 80%",
        },
      });

      // Set initial positions
      gsap.set(logoRef.current, { left: "50%", x: "-50%", top: "50%", y: "-50%", transformOrigin: "center center", opacity: 1 });
      gsap.set(textRef.current, { opacity: 0 });

      // Animate logo to move left after a delay
      tl.to(logoRef.current, { left: -40, top: 0, x: 0, y: 0, opacity: 0.1, duration: 1, ease: "power2.inOut" }, "+=1");

      tl.to(
        [textRef.current],
        {
          opacity: 1,
          duration: 1,
          ease: "power2.inOut",
          stagger: {
            amount: 0.5, // Adjust the stagger amount as needed
          },
        },
        "-=0.2"
      );

      // Clear transform property at the end of the logo animation
      tl.eventCallback("onComplete", () => {
        gsap.set(logoRef.current, { clearProps: "transform" });
      });
    }
  }, []);

  return (
    <section className="act-section100 act-bg-pri text-white act-pos-rel">
      <div className={styles.overlayLogo} ref={logoRef}>
        <Image className={styles.overlayPanel_fig} src={brandLogo} alt="Image logo" />
      </div>
      <Container>
        <Row>
          <Col md={{ span: 11, offset: 1 }}>
            <div className={`${styles.act_grid2} py-2`} ref={textRef}>
              <h2 className={`${styles.act_sectionheading} h1 mb-0`}>
                <span>Your data</span> <span>is yours alone</span>
              </h2>
              <div className={styles.act_contentlist}>
                <p>
                  Actualized will{" "}
                  <span className="act-textgradient-thrice fw-semibold">never share your data</span> without your consent.
                </p>
                <p>
                  Actualized is not a social platform, but{" "}
                  <span className="act-textgradient-thrice fw-semibold">an exclusive place</span> for its members.
                </p>
                <p>
                  Actualized{" "}
                  <span className="act-textgradient-thrice fw-semibold">is not available</span> for any marketing or
                  promotional activity.
                </p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default YourData;
