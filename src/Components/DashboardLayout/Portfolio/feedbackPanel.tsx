import React, { useState } from 'react'
import { CapitalizeFirstLetter } from '../../Common/Methods'
import styles from '../../../Components/DashboardLayout/Portfolio/portfolio.module.scss'
import Achievements from './Achievements'
import { getUserType } from '../../../pages/api/onboarding'
import { showToast } from '../../Common/Methods'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'
import { getPortfolioexperience } from '../../../pages/api/dashboard'
import FeedbackAchievements from '../../../Feedback/FeedbackAchievements'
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
    <div className="act-panel act-panel--shadow p-6">
      <h4 className="tracking-wide text-lg font-semibold mb-2">
        {CapitalizeFirstLetter(title)}
      </h4>

      <p
        className="text-gray-500 text-base font-medium tracking-wide mb-4"
        dangerouslySetInnerHTML={{ __html: description }}
      />

      <button
        className={`${styles.act_feedbackBtn}  act-btn act-btn-primary`}
        onClick={onOpenModal}
      >
        Get Feedback
      </button>

      <div className="border-r">
        <FeedbackAchievements
          userDetails={userDetails}
          achimentData={
            workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.achivements
          }
          data={options}
          successorRole={
            workExp?.[0]?.totalExperienceByRole?.[0]?.userData?.[0]?.role
          }
        />
      </div>
    </div>
  )
}

export default FeedbackPanel
