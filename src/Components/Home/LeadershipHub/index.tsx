import React from "react";
import styles from "./leadership.module.scss";
import { Row, Col, Container } from "react-bootstrap";
import Image from "next/image";

import patterTop from "../../../../public/images/svg/Capaup.svg";
import patterBottom from "../../../../public/images/svg/Capadown.svg";

const LeadershipHub = ({heading}:any) => {
  return (
    <section className="act-bgradial act-section120 act-overflow">
        <div className={`${styles.act_pattern} ${styles.act_pattern_rightTop}`}>
            <Image src={patterTop}  alt="pattern top" />
        </div>
      <Container>
        <Row>
          <Col xl={{ span: 11, offset: 1 }}>
            <div className={styles.act_grid2}>
              <h2 className={`${styles.act_sectionheading} h2 mb-0`}>
                    {/* <span>You are worth</span>{" "}
                    <span>more than you think</span> */}
                    {heading}
                </h2>
              <div className={styles.act_contentlist}>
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
            <Image src={patterBottom}  alt="pattern Down" />
        </div>
    </section>
  );
};

export default LeadershipHub;
