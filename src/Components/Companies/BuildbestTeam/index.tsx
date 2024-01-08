import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import styles from './buildteam.module.scss';
import { Row, Col, Container } from 'react-bootstrap';
import Image from 'next/image';

import scrollFig from '../../../../public/images/Companies/scrollfig.webp';

gsap.registerPlugin(ScrollTrigger);

const BuildbestTeam: React.FC<{ heading: string }> = ({ heading }) => {
  useEffect(() => {
    let boxes = gsap.utils.toArray<HTMLDivElement>("#container .w-96"),
      container = document.querySelector<HTMLDivElement>("#container"),
      text = document.querySelector<HTMLDivElement>("#text");

    ScrollTrigger.create({
      trigger: container,
      markers: true,
      pin: '#text',
      pinSpacing: false,
      start: "top 15%",
      end: () => "+=" + (boxes[boxes.length - 1].getBoundingClientRect().top - boxes[0].getBoundingClientRect().top),
    });

    boxes.forEach((box, i) => {
      ScrollTrigger.create({
        trigger: box,
        start: "top center",
        end: "bottom center",
        onToggle: self => {
          if (self.isActive && text) {
            const images = document.querySelectorAll<HTMLImageElement>("#container .act-imgfit img");
            images.forEach((image, index) => {
              image.style.display = i === index ? 'block' : 'none';
            });
          }
        }
      });
    });
  }, []);

  return (
    <section className={`act-section120 act-overflow act-pos-rel ${styles.act_pos_rel}`}>
      <Container>
        <Row>
          <Col xl={{ span: 11, offset: 1 }} className={styles.act_secgap}>
            <h2
              className={`${styles.act_sectionheading} h2 mb-0`}
              dangerouslySetInnerHTML={{ __html: heading }}
            />
            <div id="container" className={`max-w-5xl mx-auto w-full flex py-20 ${styles.act_pos_rel}`}>
              <div className={`w-1/2 space-y-16 text-white text-2xl ${styles.act_pos_rel}`}>
                <div className={`w-96 h-96 bg-red-500 p-4 ${styles.act_pos_rel}`}>
                  <h2>Real-time Benchmarking</h2>
                  <p>Benchmark your team’s performance, price and demographics against the market</p>
                </div>
                <div className={`w-96 h-96 bg-red-500 p-4 ${styles.act_pos_rel}`}>
                  <h2>Real-time Benchmarking</h2>
                  <p>Benchmark your team’s performance, price and demographics against the market</p>
                </div>
                <div className={`w-96 h-96 bg-red-500 p-4 ${styles.act_pos_rel}`}>
                  <h2>Real-time Benchmarking</h2>
                  <p>Benchmark your team’s performance, price and demographics against the market</p>
                </div>
                <div className={`w-96 h-96 bg-red-500 p-4 ${styles.act_pos_rel}`}>
                <h2>Real-time Benchmarking</h2>
                  <p>Benchmark your team’s performance, price and demographics against the market</p>
                </div>
              </div>
              <div id="text" className={`w-1/2 ${styles.act_pos_rel}`}>
                {/* Your text content here */}
                <Image className="act-imgfit" height={305} src={scrollFig} alt="Image 1" />
                <Image className="act-imgfit" height={305} src={scrollFig} alt="Image 2" />
                <Image className="act-imgfit" height={305} src={scrollFig} alt="Image 3" />
                <Image className="act-imgfit" height={305} src={scrollFig} alt="Image 4" />
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default BuildbestTeam;
