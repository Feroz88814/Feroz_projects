import React from 'react'
import { CapitalizeFirstLetter } from '../../Common/Methods'
import styles from '../../../Components/DashboardLayout/Portfolio/portfolio.module.scss'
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
  return (
    <div className="act-panel act-panel--shadow p-6">
      <h4 className="tracking-wide text-lg font-semibold mb-2">
        {CapitalizeFirstLetter(title)}
      </h4>

      <p
        className="text-gray-500 text-base font-medium tracking-wide mb-4"
        dangerouslySetInnerHTML={{ __html: description }}
      />

      <button className={`${styles.act_feedbackBtn}  act-btn act-btn-primary`}  onClick={onOpenModal}>
        Get Feedback
      </button>
    </div>
  )
}

export default FeedbackPanel
