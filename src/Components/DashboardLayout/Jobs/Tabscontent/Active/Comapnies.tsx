import React, { useState } from 'react'
import styles from './companies.module.scss'
import CompanyCard from '../../jobCard'
import teslaIcon from '../../../../../../public/images/dashboard/Jobs/tesla.png'
import CustomModal from '../../../../Common/modal'
import Accepted from '../../modalPopups/Accepted'
import CateogrieSteps from '../../cateogrieSteps'
// import CateogrieSteps from '../../cateogrieSteps'
// import ProgressBar from '../../../../../Onboarding/Common/ProgressBar'
// import CustomProgressBar from '../../../../../Onboarding/Common/ProgressBar/CustomProgressBar'
// import { useRouter } from 'next/router'
// import Feedback from '../../Feedback'

interface CompaniesProps {
  data?: any
}

const Comapnies: React.FC<CompaniesProps> = ({ data }) => {
  const [status, setStatus] = useState<string>("Accept Offer")
  const [modalContent, setModalContent] = useState<'Accept' | 'Decline'>(
    'Accept',
  )
  const[withdrawn, setWithdrawn] = useState("Withdraw Connection")
  const [modalIsOpen, setModalIsOpen] = useState(false)
  // const [currentStep, setCurrentStep] = useState(data[0].step)
  // const router = useRouter()

  const generateListHtml = (param: any, heading: any) => {
    const itemsToUse = param

    if (Array.isArray(itemsToUse)) {
      const listItemsHtml = itemsToUse
        .map(
          (item, index) =>
            `<li class="${styles['act-unorderlist__item']}" key=${index}>${item}</li>`,
        )
        .join('')
      const headingHtml = heading ? `<h6 class="fw-medium">${heading}</h6>` : ''
      return `${headingHtml}<ul class="${`${styles['act-unorderlist']} pt-2 pt-md-3`}">${listItemsHtml}</ul>`
    } else {
      return ''
    }
  }

  const toggleModal = (content: 'Accept' | 'Decline') => {
    if(status === "Offer Accepted" || status === "Declined") return;  // it will help preventing rolling back to old state
      setModalContent(content)
      setModalIsOpen(true)
  }

  const closeModal = () => {
    setModalIsOpen(false)
  }

  const handleSureClick = () => {
    if (modalContent === 'Accept') {
      // router.push(`/${<Feedback />}`)
      setStatus('Offer Accepted')
    } else if (modalContent === 'Decline') {
      setStatus('Declined')
    }

    closeModal()
  }

  const handleLaterClick = () => {
    closeModal() // Close the modal
  }

  // const incrementClick = () => {
  //   setCurrentStep(currentStep + 1)
  // }

  // console.log('data', data[0].jobstatus , withdrawn , setCurrentStep)

  return (
    <div>
      <div className={`${styles['act-cardlg']} act-border-rec p-0`}>
        {/* Header */}
        <div
          className={`${styles['act-cardlg__header']} act-card-gradient act-card-gradient--transparent h-100`}
        >
          <CompanyCard
            companycard="horizontal"
            jobposition="Chief Financial Officer (CFO)"
            logoUrl={teslaIcon}
            location={'California'}
          />
          <div className={styles['act-cardlg__header-right']}>
            {/* decline  */}
            {data[0].jobstatus === 'Offer Made' && status !== "Offer Accepted" &&
            status !== "Declined"
            && (
              <span
                className="fs-18 fw-semibold txt-red"
                onClick={() => toggleModal('Decline')}
              >
                Decline
              </span>
            )}
            {/* accepted */}
            {data[0].jobstatus === "Need to Apply" && (
              <button
              className={`act-btn act-btn-primary ${
                styles['act-modaloveride-btn']
              } ${
                status === 'Need to Apply'
                  ? styles['act-accepted-sucess']
                  : status === 'Declined'
                    ? styles['act-decline']
                    : ''
              }`}
              
              onClick={() => toggleModal('Accept')}
            >
              Apply
            </button>
            )}
            {data[0].jobstatus === 'Offer Made' && (
              <button
                className={`act-btn act-btn-primary ${
                  styles['act-modaloveride-btn']
                } ${
                  status === 'Offer Accepted'
                    ? styles['act-accepted-sucess']
                    : status === 'Declined'
                      ? styles['act-decline']
                      : ''
                }`}
                
                onClick={() => toggleModal('Accept')}
              >
                {status}
              </button>
            )}
            
             {data[0].jobstatus === "In process" && 
             (
              <button
              className={`act-btn act-btn-primary ${
                withdrawn === 'Withdraw Connection'
                  ? `${styles['act_withdraw_connection']}`
                  : `${styles['act-withdrawn']}`
              }`}
                onClick={() => setWithdrawn('Withdrawn')}
              >
                {withdrawn}
              </button>
            )}

            <CustomModal
              dynamicClass="act-modal-sm"
              isOpen={modalIsOpen}
              closeModal={closeModal}
              content={
                <Accepted
                  onSureClick={handleSureClick}
                  onCloseModal={handleLaterClick}
                  type={modalContent}
                />
              }
            />
          </div>
        </div>

        {/* Body */}
        <div className={styles['act-cardlg__body']}>
        {/* <CustomProgressBar totalSteps={5} currentStep={currentStep} /> */}
          <CateogrieSteps totalSteps={5} currentStep={2} categorySteps={1} />
          <div
            dangerouslySetInnerHTML={{
              __html: `${generateListHtml(data[0].listItems, data[0].heading)}`,
            }}
          />
        </div>
      </div>
    </div>
  )
}
export default Comapnies
