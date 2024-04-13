import React, { useState } from 'react'
import Companies from '../Tabscontent/Active/Comapnies' // Corrected the import name
import { Col, Container, Row } from 'react-bootstrap'
import CompanyCard from '../jobCard'
import { opportunityRequest } from '../../../../pages/api/companiesOnboarding'

const Active = () => {
  const [user, setUser] = React.useState([])
  const [activeTab, setActiveTab] = useState(null)
  const [localHasJob, setLocalHasJob] = useState(true)

  const handleJobUpdate = () => {
    setLocalHasJob(true)
  }
  console.log(localHasJob)
  React.useEffect(() => {
    const params = {
      key: 'record_status',
      value: 'active',
    }
    opportunityRequest(params).then((res: any) => {
      setUser(res?.data?.data)
      setActiveTab(res?.data && res?.data?.data[0]?.shortlisted_id)
    })
  }, [])

  const companyFilterData =
    user &&
    activeTab &&
    user?.filter((item: any) => item?.shortlisted_id === activeTab)

  return (
    <div>
      {user && user.length > 0 ? (
        user.map((job: any, index: any) =>
          job.shortlisted_status !== 'Request Declined' ? (
            <div className="" key={job.shortlisted_id}>
              <Container fluid>
                <Row>
                  <Col md={4}>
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
                  </Col>
                  {activeTab && (
                    <Col md={8}>
                      <Companies data={companyFilterData} />
                    </Col>
                  )}
                </Row>
              </Container>
            </div>
          ) : null,
        )
      ) : (
        <div
          className="act-border-rec act-border-rec--space text-center"
          key=""
        >
          <h3 className="fs-32 fw-semibold txt-blue-60">
            There is no job outreach for you
          </h3>
          <p className="fs-20 txt-gray-60 pb-3">
            Are you looking for opportunities?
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
