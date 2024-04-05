import React, { useState } from 'react'
import Companies from '../Tabscontent/Active/Comapnies' // Corrected the import name
import { Col, Container, Row } from 'react-bootstrap'

import CompanyCard from '../jobCard'
import { opportunityRequest } from '../../../../pages/api/companiesOnboarding'



const Active = () => {
  const [localHasJob, setLocalHasJob] = useState(true);
  const [user, setUser] = React.useState<any>([]);

  // Initialize activeTab with the first shortlisted_id if user array is not empty
  const [activeTab, setActiveTab] = useState<any>(null);


  const handleJobUpdate = () => {
    setLocalHasJob(true);
  }

  React.useEffect(() => {
    const params = {
      key: "record_status",
      value: "active"
    };
    opportunityRequest(params).then((res: any) => {
      setUser(res?.data?.data);
      setActiveTab(res?.data?.data[0]?.shortlisted_id)
    });
  }, []);

  const companyFilterData = user && activeTab && user?.filter((item: any) => item?.shortlisted_id === activeTab);
  return (
    <div>
      {localHasJob ? (
        <div className="">
          <Container fluid>
            <Row>
              <Col md={4}>
                {user.map((job: any, index: any) => (
                  <CompanyCard
                    key={index}
                    id={job.shortlisted_id}
                    companycard="vertical"
                    status={job.shortlisted_status}
                    companyname={job.company_name}
                    location={job.location}
                    jobposition={job.candidate_role}
                    ceo={job.ceo_name}
                    headquarters={job.company_headquaters}
                    logoUrl={job.company_logo}
                    activeTab={activeTab}
                    fetchActiveTab={setActiveTab}
                  />
                ))}
              </Col>
              <Col md={8}>
                <Companies data={companyFilterData} />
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
