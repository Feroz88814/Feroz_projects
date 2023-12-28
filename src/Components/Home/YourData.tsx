import React from "react";
import styles from "./LeadershipHub/leadership.module.scss";
import { Row, Col, Container } from "react-bootstrap";
import Image from "next/image";

const YourData = () => {
  return (
    <section className="act-section100 act-bg-pri text-white">
      <Container>
        <Row>
          <Col md={{ span: 11, offset: 1 }}>
            <div className={`${styles.act_grid2} py-2`}>
              <h2 className={`${styles.act_sectionheading} h1 mb-0`}>
                    <span>Your data</span>{" "}
                    <span>is yours alone</span>
                </h2>
              <div className={styles.act_contentlist}>
                <p>
                Actualized will {" "}
                  <span className="act-textgradient-thrice fw-semibold">
                  never share your data
                  </span>{" "}
                  without your consent.
                </p>
                <p>
                Actualized is not a social platform, but {" "}
                  <span className="act-textgradient-thrice fw-semibold">
                    an exclusive place
                  </span>{" "}
                    for its members.
                </p>
                <p>
                Actualized {" "}
                  <span className="act-textgradient-thrice fw-semibold">
                    is not available
                  </span>{" "}
                  for any marketing or promotional activity.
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
