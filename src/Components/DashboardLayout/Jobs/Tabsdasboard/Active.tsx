import React, { useState } from 'react'
import Companies from '../Tabscontent/Active/Comapnies' // Corrected the import name
import { Col, Container, Row } from 'react-bootstrap'

const Active = () => {
  const [localHasJob, setLocalHasJob] = useState(true)
  // const [activeTab, setActiveTab] = useState(0);
  // const TabContentComponent = tabComponents[activeTab];

  const handleJobUpdate = () => {
    setLocalHasJob(true)
  }

  // const handleTabSelect = (index: number) => {
  //   console.log(`Selected tab index: ${index}`);
  //   setActiveTab(index);
  // };

  return (
    <div>
      {localHasJob ? (
        <div className="">
          <Container fluid>
            <Row>
              <Col md={4}>
                <h1>hello</h1>
              </Col>
              <Col md={8}>
                <Companies />
              </Col>
            </Row>
          </Container>
        </div>
      ) : (
        <div className="act-border-rec act-border-rec--space text-center">
          <h3 className="fs-32 fw-semibold txt-blue-60">
            There is no job outreach for you
          </h3>
          <p className="fs-20 txt-gray-60 pb-3">
            Are you looking for opportunities?{' '}
          </p>
          <button
            className="act-btn act-btn-primary mt-md-4"
            onClick={handleJobUpdate}
          >
            Update job preferences
          </button>
        </div>
      )}
    </div>
  )
}

export default Active
