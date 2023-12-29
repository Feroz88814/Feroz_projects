import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import styles from "./Sections.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const SectionSix = () => {
  return (
    <section className="act-section100 act-overflow">
      <Container>
        <Row>
          <Col xl={9} lg={12} className="mx-auto text-center">
              <h2 className={`${styles.act_slideheading} h1 px-xl-5`}>
                Actualized 
                <div className="text-swiper d-md-inline-flex">
                <Swiper
                  direction="vertical"
                  autoplay={{
                    delay: 1000,
                    disableOnInteraction: false,
                  }}
                  speed={1000}
                  modules={[Autoplay]}
                  loop={true}
                  // fadeEffect={{ crossFade: true }}
                >
                  <SwiperSlide>
                    <span className="act-textgradient--pri">is backed by</span>
                  </SwiperSlide>
                  <SwiperSlide>
                    <span className="act-textgradient--pri">built by</span>
                  </SwiperSlide>
                  <SwiperSlide>
                    <span className="act-textgradient--pri">made for</span>
                  </SwiperSlide>
                </Swiper>
              </div>  
                C-Suite Leaders.
              </h2>
            <button className="act-btn act-btn-primary mt-4 mt-md-5">
              Check Membership
            </button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SectionSix;
