import React, { useState, useEffect } from 'react'
import Companies from '../Tabscontent/Active/Comapnies' // Corrected the import name
import { Col, Container, Row } from 'react-bootstrap'
import CompanyCard from '../jobCard'
import { opportunityRequest } from '../../../../pages/api/companiesOnboarding'
import { showToast, useWindowSize } from '../../../Common/Methods'
import { useRouter } from 'next/router'
import styles from '../../dashboardLayout.module.scss'
import CustomCard from '../../../Common/Cards'
interface Job {
  shortlisted_id: string
  shortlisted_status: string
  company_name: string
  location: string
  candidate_role: string
  ceo_name: string
  company_headquaters: string
  company_logo: string
  offer_status: string
}

const Active = ({
  setLoading,
  setActiveKey,
  stateChange,
  setStateChange,
}: any) => {
  const [user, setUser] = useState<Job[]>([])
  const [activeTab, setActiveTab] = useState<string | null>(null)
  const [localHasJob, setLocalHasJob] = useState(true)
  const router = useRouter()
  console.log(localHasJob)
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  useEffect(() => {
    const fetchData = async () => {
      const params = {
        key: 'record_status',
        value: 'active',
      }
      setLoading(true)
      opportunityRequest(params)
        .then((response) => {
          const activeJobs = response?.data?.data?.filter(
            (va: any) =>
              va.shortlisted_status !== 'Decline' &&
              va.shortlisted_status !== 'Request Declined' &&
              va.offer_status !== 'Declined' &&
              va.shortlisted_status !== 'Withdrawn',
          )
          setUser(activeJobs)
          setActiveTab(activeJobs?.[0]?.shortlisted_id)
        })
        .catch((err) => showToast(err.message))
        .finally(() => setLoading(false))
    }
    fetchData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stateChange])

  const handleJobUpdate = () => {
    setLocalHasJob(true)
    router.push('/jobPreference') // Navigate to the /jobPreference route
  }
  const companyFilterData =
    user &&
    activeTab &&
    user.filter((item: Job) => item.shortlisted_id === activeTab)

  return (
    <Container fluid>
      <Row style={{ padding: '0 !important' }}>
        {user?.some(
          (u) =>
            u.shortlisted_status !== 'Decline' && u.offer_status !== 'Declined',
        ) ? (
          <>
            <Col
              md={user?.length > 0 ? 5 : 12}
              className={`jobs-list ${styles.padding_tab_mb}`}
              style={{
                paddingLeft: '0 !important',
                paddingRight: '0 !important',
              }}
            >
              {user && user?.length > 0 ? (
                user.map((job: any) =>
                  job.shortlisted_status !== 'Request Declined' &&
                  job.shortlisted_status !== 'Decline' &&
                  job.shortlisted_status !== 'Withdrawn' &&
                  job.offer_status !== 'Declined' ? (
                    <>
                      {isDesktop ? (
                        <div className="" key={job.shortlisted_id}>
                          <CompanyCard
                            key={job.shortlisted_id}
                            id={job.shortlisted_id}
                            companycard="vertical"
                            status={
                              job.offer_status === 'Offer Accepted' ||
                              job.shortlisted_status === 'Withdrawn'
                                ? job.offer_status
                                : job.offer_status === 'Offer Sent'
                                  ? 'Offer Made'
                                  : job.shortlisted_status
                            }
                            companyname={job.company_name}
                            location={job.location}
                            jobposition={job.candidate_role}
                            ceo={job.ceo_name}
                            headquarters={job.company_headquaters}
                            logoUrl={job.company_logo}
                            activeTab={activeTab}
                            fetchActiveTab={setActiveTab}
                          />
                        </div>
                      ) : (
                        <div>
                          <CustomCard
                            title={job.title || ''}
                            description={job.description || ''}
                            cardType="jobs"
                            collapsible
                            isOpen={activeTab === job.shortlisted_id}
                            onClick={() =>
                              setActiveTab(
                                activeTab === job.shortlisted_id
                                  ? -1
                                  : job.shortlisted_id,
                              )
                            }
                            jobs={job}
                            content={
                              <Companies
                                data={companyFilterData}
                                setActiveKey={setActiveKey}
                                setLoading={setLoading}
                                setStateChange={setStateChange}
                              />
                            }
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                          />
                        </div>
                      )}
                    </>
                  ) : null,
                )
              ) : (
                <div
                  className="act-border-rec act-resp-card act-border-rec--space text-center"
                  key=""
                >
                  <h3 className="fs-32 fw-semibold txt-blue-60 resp-button-card-h1">
                    There is no job outreach for you
                  </h3>
                  <p className="fs-20 txt-gray-60 pb-3">
                    Are you looking for opportunities?
                  </p>
                  <button
                    className="act-btn act-btn-primary mt-md-4 resp-button-card"
                    onClick={handleJobUpdate}
                  >
                    Update job preferences
                  </button>
                </div>
              )}
            </Col>

            {user?.length > 0 &&
            isDesktop &&
            user.some((u) => u.shortlisted_status !== 'Decline') ? (
              <Col md={7} className={`${styles.padding_tab_mb}`}>
                <Companies
                  data={companyFilterData}
                  setActiveKey={setActiveKey}
                  setLoading={setLoading}
                  setStateChange={setStateChange}
                />
              </Col>
            ) : null}
          </>
        ) : (
          <div
            className="act-border-rec act-resp-card act-border-rec--space text-center"
            key=""
          >
            <h3 className="fs-32 fw-semibold txt-blue-60 resp-button-card-h1">
              There is no job outreach for you
            </h3>
            <p className="fs-20 txt-gray-60 pb-3">
              Are you looking for opportunities?
            </p>
            <button
              className="act-btn act-btn-primary mt-md-4 resp-button-card"
              onClick={handleJobUpdate}
            >
              Update job preferences
            </button>
          </div>
        )}
      </Row>
    </Container>
  )
}

export default Active
