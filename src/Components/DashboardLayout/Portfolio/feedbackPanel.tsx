import React, { useState } from 'react'
import { CapitalizeFirstLetter } from '../../Common/Methods'
import styles from '../../../Components/DashboardLayout/Portfolio/portfolio.module.scss'
import { getUserType } from '../../../pages/api/onboarding'
import { showToast } from '../../Common/Methods'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'
import { getPortfolioexperience } from '../../../pages/api/dashboard'
import FeedbackAchievements from '../../../Feedback/FeedbackAchievements'
import { load } from '@amcharts/amcharts4/.internal/core/utils/Net'
interface FeedbackPanelProps {
  title: string
  description: string
  onOpenModal?: () => void
}
const FeedbackPanel: React.FC<FeedbackPanelProps> = ({
  title,
  description,
  onOpenModal,
}) => {
  const userDetails = getUserType('userDetails')
  const [workExp, setWorkExp] = useState<any>([])
  const [options, setOptions] = React.useState<any>([])
  const [loading, setLoading] = useState(false)
  console.log(loading)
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
    <div className={`act-border-rec act-border-rec--space`}>
      <div className={styles.feedbackHeader}>
        <div className={styles.feedbackText}>
          <h4 className="tracking-wide text-lg font-semibold mb-2">
            {CapitalizeFirstLetter(title)}
          </h4>
          <p
            className="text-gray-500 text-base font-medium tracking-wide mb-0"
            dangerouslySetInnerHTML={{ __html: description }}
          />
        </div>

        <div className={styles.feedbackAction}>
          <button
            className={`${styles.act_feedbackBtn} act-btn act-btn-primary`}
            onClick={onOpenModal}
          >
            Get Feedback
          </button>
        </div>
      </div>

      <div className={styles.feedbackWrapper}>
        <div className={styles.feedbackLeft}>
          <FeedbackAchievements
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
         <div className={`${styles.topSkills} d-grid gap-3`}>
            <p className={styles.topSkillsTitle}>Top Skills</p>
            <ul className={styles.topSkillsList}>
              <li>
                <span className={styles.skillIndicator}></span>
                <span className={styles.skillText}>Cost Management (20)</span>
              </li>
              <li>
                <span className={styles.skillIndicator}></span>
                <span className={styles.skillText}>
                  Financial planning & analytics (18)
                </span>
              </li>
              <li>
                <span className={styles.skillIndicator}></span>
                <span className={styles.skillText}>
                  Profile Improvement (11)
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className={`${styles.verticalBorder} m-4`}></div>
        <div className={styles.feedbackRight}>
          <h5 className={styles.peersTitle}>Peers List (30)</h5>

          <div className={styles.peersList}>
            <ul className={styles.peersItems}>
              {[
                {
                  name: 'Omar Korsgaard',
                  role: 'CTO',
                  company: 'Kotatech Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
                {
                  name: 'Abram Korsgaard',
                  role: 'CTO',
                  company: 'ZYX Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
                {
                  name: 'Charlie Dokidis',
                  role: 'CEO',
                  company: 'ABC solutions Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
                {
                  name: 'Charlie Dokidis',
                  role: 'CEO',
                  company: 'ABC solutions Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
                {
                  name: 'Charlie Dokidis',
                  role: 'CEO',
                  company: 'ABC solutions Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
                  {
                  name: 'Charlie Dokidis',
                  role: 'CEO',
                  company: 'ABC solutions Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
                  {
                  name: 'Charlie Dokidis',
                  role: 'CEO',
                  company: 'ABC solutions Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
                  {
                  name: 'Charlie Dokidis',
                  role: 'CEO',
                  company: 'ABC solutions Pvt Ltd',
                  skills: [
                    'Cost Management',
                    'Financial planning & analytics',
                    'Profile Improvement',
                  ],
                },
              ].map((peer, index) => (
                <li
                  key={index}
                  className={`${styles.peerCard} pb-3 border-bottom`}
                >
                  <div className={`${styles.peerHeader} d-flex gap-2`}>
                    <span className={styles.peerName}>{peer.name}</span>
                    <span
                      className={`${styles.peerBadge} fs-14 fw-medium rounded-4 px-2 pt-1 act-textgradient--pri`}
                    >
                      {peer.role}
                    </span>
                  </div>
                  <p className={styles.peerCompany}>{peer.company}</p>
                  <div className={styles.peerSkills}>
                    {peer.skills.map((skill, idx) => (
                      <span key={idx} className={styles.peerSkill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FeedbackPanel
