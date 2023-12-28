import React, { useEffect, useState } from 'react'
import styles from './TermsConditions.module.scss'
import { Col, Container, Row } from 'react-bootstrap'

function TermsConditions() {

  return (
    <div>
      <div className={styles.emptyHeight}></div>
      <section className={styles.terms_conditions}>
        <Container>
          <div className='col-md-11 mx-auto'>
            <Row>
              <Col md={5} className="">
                <h1 className="h2">Terms & Conditions</h1>
              </Col>
              <Col md={7} className="">
                  <ul>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites. Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service. Terms of service can also be merely a disclaimer, especially regarding the use of websites.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service. Terms of service can also be merely a disclaimer, especially regarding the use of websites. Terms of service can also be merely a disclaimer, especially regarding the use of websites.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service. Terms of service can also be merely a disclaimer, especially regarding the use of websites.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites.</li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service are the legal agreements between a service provider and a person who wants to use that service. The person must agree to abide by the terms of service in order to use the offered service. </li>
                    <li className='fs-18 mb-md-4 mb-3 ps-md-2 ps-1 fw-reg txt-gray-60'>Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service can also be merely a disclaimer, especially regarding the use of websites.Terms of service are the legal agreements between a service provider and a person who wants to use that service.</li>
                  </ul>
              </Col>
            </Row>
          </div>
        </Container>
      </section>
    </div>
  )
}

export default TermsConditions