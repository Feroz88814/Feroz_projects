import React from 'react'
import CompanyCard from '../jobCard'
import styles from '../jobs.module.scss'
import { opportunityRequest } from '../../../../pages/api/companiesOnboarding'
import { useRouter } from 'next/router'
import { showToast } from '../../../Common/Methods'
const Closed = ({ stateChange }: any) => {
  const [user, setUser] = React.useState<any>([])
  const [activeTab, setActiveTab] = React.useState<string | null>(null)
  const router = useRouter()

  React.useEffect(() => {
    const params = {
      key: 'record_status',
      value: 'active',
    }
    opportunityRequest(params)
      .then((res: any) => {
        setUser(res?.data?.data)
      })
      .catch((err) => showToast(err.message))
  }, [stateChange])

  const [localHasJob, setLocalHasJob] = React.useState(true)

  const handleJobUpdate = () => {
    setLocalHasJob(true)
    router.push('/jobPreference') // Navigate to the /jobPreference route
  }
  console.log(localHasJob, activeTab)
  return (
    <div className={user?.length > 0 ? styles['act-card-group'] : ''}>
      {user && user?.length > 0 ? (
        user
          .filter(
            (job: any) =>
              job.shortlisted_status === 'Request Declined' ||
              job.shortlisted_status === 'Decline' ||
              job.offer_status === 'Declined' ||
              job.shortlisted_status === 'Withdrawn',
          )
          .map((job: any) => (
            <CompanyCard
              key={job.shortlisted_id}
              companycard="vertical"
              status={
                job.offer_status === 'Offer Accepted' ||
                job.offer_status === 'Declined'
                  ? job.offer_status
                  : job.shortlisted_status === 'Declined Offer'
                    ? job.shortlisted_status
                    : job.shortlisted_status
              }
              companyname={job.company_name}
              location={job.location}
              jobposition={job.candidate_role}
              ceo={job.ceo_name}
              headquarters={job.company_headquaters}
              logoUrl={job.company_logo}
              activeTab={''}
              fetchActiveTab={setActiveTab}
            />
          ))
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

export default Closed
