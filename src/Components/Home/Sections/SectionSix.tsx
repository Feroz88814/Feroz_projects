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
    <section className="act-section100">
      <Container>
        <Row>
          <Col xl={9} lg={12} className="mx-auto text-center">
            <div className="d-flex">
              <h2 className="h1 px-xl-5">Actualized </h2>
              <div className="text-swiper">
                <Swiper
                  direction="vertical"
                  autoplay={{
                    delay: 500,
                    disableOnInteraction: false,
                  }}
                  modules={[Autoplay]}
                  loop={true}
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
            </div>
            <h2 className="h1 px-xl-5">C-Suite Leaders.</h2>
            <button className="act-btn act-btn-primary">
              Check Membership
            </button>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default SectionSix;
