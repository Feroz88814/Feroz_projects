import React from "react";
import styles from "./HomeDashboard.module.scss";
import { Tabs, Tab, Row, Col, Container } from "react-bootstrap";
import dashboardImg from "../../../../public/images/Home/dashboardImg.png";
import Image from "next/image";

const ActualizedDashboard = () => {
  return (
    <section className={`${styles.main} text-center act-section100 `}>
          <Container>
            <Row>
              <h2 className="h2 fw-medium txt-primary">The Actualized Dashboard</h2>
              <p className="fs-20 txt-primary act-lettrspace1">You won’t need a CV anymore.</p>
            </Row>
            <Tabs className="actualize_tabs">
              <Tab eventKey="executive" title="Executive">
                  <Row className="gap-4 gap-md-5 align-items-md-center">
                    <Col md={6}>
                      <Image className="w-100 h-auto" src={dashboardImg} alt="" />
                    </Col>
                    <Col md={5} className={styles['for-executives']}>
                      <h3 className="fs-40 fw-semibold act-textgradient--sec d-inline-block mb-3">For Executives</h3>
                      <ul className={styles.act_blocklist}>
                        <li>Are you paid in line with the market?</li>
                        <li>Does your pay match your performance?</li>
                        <li>Can you earn more?</li>
                        <li>Do your know about better jobs in the market?</li>
                      </ul>
                      <div className={`${styles['act-btn_group']} mt-3 mt-md-4`}>
                        <button className='act-btn act-btn-primary act-btn--lg act-btn-wauto '>Build Your Dashboard</button>
                        <button className='act-btn act-border act-border-pri-info'>Learn More</button>
                      </div>
                    </Col>
                  </Row>
              </Tab>
              <Tab eventKey="companies" title="Companies">
                Tab content for Companies
              </Tab>
            </Tabs>
    </Container>
    </section>
  );
};

export default ActualizedDashboard;
