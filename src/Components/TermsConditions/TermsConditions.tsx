import React, { useEffect, useState } from "react";
import styles from "./TermsConditions.module.scss";
import { Col, Container, Row } from "react-bootstrap";

function TermsConditions() {
  return (
    <section className={styles.terms_conditions}>
      <Container>
        <div className="col-md-11 mx-auto">
          <Row>
            <Col md={5}>
              <div className={styles.act_sidesticky}>
                <h1 className="h2">Terms & Conditions</h1>
              </div>
            </Col>
            <Col md={7} className="">
              <ul>
                <li>
                  Terms of service are the legal agreements between a service
                  provider and a person who wants to use that service. The
                  person must agree to abide by the terms of service in order to
                  use the offered service.
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites. Terms of service are the legal
                  agreements between a service provider and a person who wants
                  to use that service. The person must agree to abide by the
                  terms of service in order to use the offered service.
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites.Terms of service are the legal
                  agreements between a service provider and a person who wants
                  to use that service. The person must agree to abide by the
                  terms of service in order to use the offered service. Terms of
                  service can also be merely a disclaimer, especially regarding
                  the use of websites.
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites.Terms of service are the legal
                  agreements between a service provider and a person who wants
                  to use that service. The person must agree to abide by the
                  terms of service in order to use the offered service. Terms of
                  service can also be merely a disclaimer, especially regarding
                  the use of websites. Terms of service can also be merely a
                  disclaimer, especially regarding the use of websites.
                </li>
                <li>
                  Terms of service are the legal agreements between a service
                  provider and a person who wants to use that service. The
                  person must agree to abide by the terms of service in order to
                  use the offered service. Terms of service can also be merely a
                  disclaimer, especially regarding the use of websites.
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites.Terms of service are the legal
                  agreements between a service provider and a person who wants
                  to use that service. The person must agree to abide by the
                  terms of service in order to use the offered service.
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites.Terms of service can also be
                  merely a disclaimer, especially regarding the use of
                  websites.Terms of service are the legal agreements between a
                  service provider and a person who wants to use that service.
                  The person must agree to abide by the terms of service in
                  order to use the offered service.
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites.
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites.Terms of service are the legal
                  agreements between a service provider and a person who wants
                  to use that service. The person must agree to abide by the
                  terms of service in order to use the offered service.{" "}
                </li>
                <li>
                  Terms of service can also be merely a disclaimer, especially
                  regarding the use of websites.Terms of service can also be
                  merely a disclaimer, especially regarding the use of
                  websites.Terms of service are the legal agreements between a
                  service provider and a person who wants to use that service.
                </li>
              </ul>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
}

export default TermsConditions;
