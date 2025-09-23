import React from 'react'
import { CapitalizeFirstLetter } from '../../../Common/Methods'
import styles from '../../../../Components/DashboardLayout/Portfolio/portfolio.module.scss'
import PeerInsighs from './peerInsights'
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
      <PeerInsighs />
    </div>
  )
}

export default FeedbackPanel
