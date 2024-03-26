import React, { useState } from 'react'
import Companies from '../Tabscontent/Active/Comapnies' // Corrected the import name
import { Col, Container, Row } from 'react-bootstrap'
import teslaIcon from '../../../../../public/images/dashboard/Jobs/tesla.png'
import CompanyCard from '../jobCard'

const jobData = [
  {
    id: 101,
    status: 'Declined',
    companyname: 'Tesla',
    location: 'Texas',
    jobposition: 'Chief Financial Officer',
    ceo: 'Elon Musk',
    headquarters: 'Austin, Texas, USA',
    logoUrl: teslaIcon,
    jobstatus: "Offer Made",
    step: 4,
    heading:'You’ll be expected to take over the following responsibilities:',
    listItems: [
      'Develop and implement the companys technology strategy and roadmap.',
      'Identify and evaluate new technologies and solutions that align with our business goals.',
      'Lead the technology team and manage their performance to deliver high-quality work.',
      'Collaborate with cross-functional teams to ensure our technology solutions meet the needs of our customers and align with our business goals',
      'Ensure the security and reliability of our technology solutions.',
      'Oversee the development and maintenance of our technology infrastructure and systems.',
      'Manage the technology budget and ensure it supports our business objectives.',
      'Provide leadership and guidance to the technology team and promote a culture of innovation and collaboration.',
    ]
  },
  {
    id: 102,
    status: 'Declined',
    companyname: 'Tesla',
    location: 'Texas',
    jobposition: 'Chief Financial Officer',
    ceo: 'Elon Musk',
    headquarters: 'Denver, Texas, USA',
    logoUrl: teslaIcon,
    step:3,
    jobstatus: "In process",
    heading:'You’ll be expected to take over the following responsibilities:',
    listItems: [
      'Ensure the security and reliability of our technology solutions.',
      'Oversee the development and maintenance of our technology infrastructure and systems.',
      'Manage the technology budget and ensure it supports our business objectives.',
      'Provide leadership and guidance to the technology team and promote a culture of innovation and collaboration.',
      'Develop and implement the companys technology strategy and roadmap.',
      'Identify and evaluate new technologies and solutions that align with our business goals.',
      'Lead the technology team and manage their performance to deliver high-quality work.',
      'Collaborate with cross-functional teams to ensure our technology solutions meet the needs of our customers and align with our business goals',
    ]
  },
  {
    id: 103,
    status: 'Declined',
    companyname: 'Tesla',
    location: 'Texas',
    jobposition: 'Chief Financial Officer',
    ceo: 'Elon Musk',
    headquarters: 'Denver, Texas, USA',
    logoUrl: teslaIcon,
    step: 0,
    jobstatus: "Need to Apply",
    heading:'You’ll be expected to take over the following responsibilities:',
    listItems: [
      'Ensure the security and reliability of our technology solutions.',
      'Oversee the development and maintenance of our technology infrastructure and systems.',
      'Manage the technology budget and ensure it supports our business objectives.',
      'Provide leadership and guidance to the technology team and promote a culture of innovation and collaboration.',
      'Develop and implement the companys technology strategy and roadmap.',
      'Identify and evaluate new technologies and solutions that align with our business goals.',
      'Lead the technology team and manage their performance to deliver high-quality work.',
      'Collaborate with cross-functional teams to ensure our technology solutions meet the needs of our customers and align with our business goals',
    ]
  },
  // Add more job data objects as needed
]

const Active = () => {
  const [localHasJob, setLocalHasJob] = useState(true)
  const [activeTab, setActiveTab] = useState<any>(jobData[0].id);
  // const TabContentComponent = tabComponents[activeTab];


  const handleJobUpdate = () => {
    setLocalHasJob(true)
  }

  // const handleTabSelect = (index: number) => {
  //   console.log(`Selected tab index: ${index}`);
  //   setActiveTab(index);
  // };

  
  const companyFilterData = jobData && activeTab && jobData?.filter((item: any) => item.id === activeTab)

  return (
    <div>
      {localHasJob ? (
        <div className="">
          <Container fluid>
            <Row>
              <Col md={4}>
                {jobData.map((job, index) => (
                  <CompanyCard
                    key={index}
                    id={job.id}
                    companycard="vertical"
                    status={job.status}
                    companyname={job.companyname}
                    location={job.location}
                    jobposition={job.jobposition}
                    ceo={job.ceo}
                    headquarters={job.headquarters}
                    logoUrl={job.logoUrl}
                    activeTab={activeTab}
                    fetchActiveTab={setActiveTab}
                  />
                ))}
              </Col>
              <Col md={8}>
                <Companies data={companyFilterData}/>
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
