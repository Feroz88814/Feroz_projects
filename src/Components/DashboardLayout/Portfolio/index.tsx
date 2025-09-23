import React, { useState } from 'react'
import AuthorPanel from './authorPanel'
import TotalExprience from './totalExprience'
import CompanySize from './companySize'
import Achievements from './Achievements'
import WorkExprience from './workExprience'
import styles from './portfolio.module.scss'
import { getPortfolioexperience } from '../../../pages/api/dashboard'
import { getUserType } from '../../../pages/api/onboarding'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'
import { showToast, useRemoveBodyBorder } from '../../Common/Methods'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import CustomModal from '../../Common/modal'
import Head from 'next/head'
import InvitePeersForm from './InvitepeersForm'
import FeedbackPanel from '../Portfolio/getFeedback'

const Portfolio = () => {
  useRemoveBodyBorder()
  const userDetails = getUserType('userDetails')
  const [options, setOptions] = React.useState<any>([])
  const [workExp, setWorkExp] = useState<any>([])
  const [isFeedbackModalOpen, setIsFeedbackModalOpen] = useState(false)

  const openFeedbackModal = () => setIsFeedbackModalOpen(true)
  const closeFeedbackModal = () => setIsFeedbackModalOpen(false)
  const companySize = {
    revenue: workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.revenue,
    employees:
      workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]
        ?.number_of_employees,
    teamSize:
      workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.team_size,
    directTeam:
      workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.direct_team_size,
  }

  const [loading, setLoading] = useState(false)

  React.useEffect(() => {
    axios
      .post(base_url + '/csute-onboarding-eighty', {
        csutes: ['ceo'],
      })
      .then((res: any) => {
        const findOptions: any = res?.data?.data?.filter(
          (itm: any) => itm.keyAttr === 'my-top-three-achievements',
        )
        setOptions(findOptions)
      })
      .catch((err: any) => showToast(err.message))

    setLoading(true)
    getPortfolioexperience()
      .then((res: any) => setWorkExp(res?.data?.data))
      .catch((err) => showToast(err.message))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="act-bgasgray">
      <Head>
        <title>Actualized | Portfolio</title>
      </Head>
      <div className={`${styles['act-portfolio-container']}`}>
        <AuthorPanel
          data={userDetails}
          role={
            workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.user_role
          }
        />
        {workExp && (
          <TotalExprience
            companiesData12={workExp?.[0]?.totalExperienceByRole?.[0]}
          />
        )}
        <CompanySize data={companySize} edit />
        <div className={styles['act-grid2']}>
          {workExp && (
            <WorkExprience
              companiesData={workExp?.[0]?.totalExperienceByUserId}
            />
          )}
          {options.length > 0 && workExp && (
            <Achievements
              userDetails={userDetails}
              achimentData={
                workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]
                  ?.achivements
              }
              data={options}
              successorRole={
                workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.role
              }
            />
          )}
        </div>
        <FeedbackPanel
          title="Peer Insight Chart"
          description={`Discover how peers see your strengths. Their feedback builds your insights chart<br/>A clear way to showcase your value.`}
          onOpenModal={openFeedbackModal}
        />
        <CustomModal
          isOpen={isFeedbackModalOpen}
          closeModal={closeFeedbackModal}
          dynamicClass="act-modal-sm"
          backdrop="static"
          keyboard={false}
          content={
            <InvitePeersForm
              onCancel={closeFeedbackModal}
              onSend={() => {
                console.log('Send request clicked')
                closeFeedbackModal()
              }}
            />
          }
        />
      </div>
      {loading && <ModalOverlay />}
    </div>
  )
}

export default Portfolio
