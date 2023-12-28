import React, {useEffect} from 'react';
import { gsap } from 'gsap';
import ScrollTrigger from 'gsap/dist/ScrollTrigger';
import styles from "./Banner.module.scss";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Link from "next/link";

interface BannerProps {
  // imageUrl: any;
  videoUrl: string;
  // altText: string;
  bannerText: string;
  bannerHighlight: string;
}

gsap.registerPlugin(ScrollTrigger);

const Banner: React.FC<BannerProps> = ({ videoUrl, bannerText, bannerHighlight }) => {

  return (
    <section className={`${styles.act_bannerwrapper} px-0 gsap-container`}>
      
      <video className={`${styles.act_bannerFig} act-imgfit d-block`} loop muted autoPlay preload="auto" crossOrigin="anonymous" tabIndex={0}>
        <source src={videoUrl} type="video/mp4" />
      </video>

      {/* <img src={imageUrl} alt={altText} className={`${styles.act_bannerFig} act-imgfit`} /> */}

        <div className={`${styles.act_bannerContent} act-flexVr flex-column`}>
          <Container>
              <Row>
                <Col xl={7} lg={12} className="mx-auto text-center">
                    <h1 className='h1 text-center'>
                        <div className='text-appear'><span className='d-block'>{bannerText}</span></div>
                        <div className='text-appear'><span className='txt-red d-block'>{bannerHighlight}</span></div>
                    </h1>
                    <p className='fs-20 px-4 px-md-5 mx-xl-5'>An exclusive platform for CEOs, C-Suite Executives and C-Suite Successors.</p>
                    <Link className='act-btn act-btn--lg act-btn-default mt-4 mt-md-5' href="mailto:team@actualized.io">Check Membership</Link>
                </Col>
              </Row>
          </Container>
      </div>
      </section>
  );
};

export default Banner;
