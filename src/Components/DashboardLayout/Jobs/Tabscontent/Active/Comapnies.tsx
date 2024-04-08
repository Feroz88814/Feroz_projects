import React from 'react'
import styles from './companies.module.scss'
import CompanyCard from '../../jobCard'
import teslaIcon from '../../../../../../public/images/dashboard/Jobs/tesla.png'
import { acceptConnectionRequest } from '../../../../../pages/api/companiesOnboarding'
// import CustomModal from '../../../../Common/modal'
// import Accepted from '../../modalPopups/Accepted'
// import CateogrieSteps from '../../cateogrieSteps'


interface CompaniesProps {
  data?: any
}

const Comapnies: React.FC<CompaniesProps> = ({ data }) => {
  console.log("terra", data);
  // const [status, setStatus] = useState<string>("Accept Offer")
  // const [modalContent, setModalContent] = useState<'Accept' | 'Decline'>(
  //   'Accept',
  // )



  // Function to handle accepting or declining connection request
  const handleConnectionAction = async (action: string) => {
    try {
      const response = await acceptConnectionRequest({
        shortlisted_id: data[0].shortlisted_id,
        shortlisted_status: action
      });
      console.log('Response:', response.data);
      window.location.reload();
    } catch (error) {
      console.error('Error:', error);
      // Handle error
    }
  };
  const isRequestSent = data && data[0]?.shortlisted_status === "Request Sent";
  const isRequestDeclined = data && data[0]?.shortlisted_status === "Request Declined"
  const isRequestAccept = data && data[0]?.shortlisted_status === "Accept Connection";
  // const [modalIsOpen, setModalIsOpen] = useState(false)

  // const generateListHtml = (param: any) => {
  //   const itemsToUse = param

  //   if (Array.isArray(itemsToUse)) {
  //     const listItemsHtml = itemsToUse
  //       .map(
  //         (item, index) =>
  //           `<li class="${styles['act-unorderlist__item']}" key=${index}>${item}</li>`,
  //       )
  //       .join('')
  //     const headingHtml = param ? `<h6 class="fw-medium">${param}</h6>` : ''
  //     return `${headingHtml}<ul class="${`${styles['act-unorderlist']} pt-2 pt-md-3`}">${listItemsHtml}</ul>`
  //   } else {
  //     return ''
  //   }
  // }

  // const toggleModal = (content: 'Accept' | 'Decline') => {
  //   if (status === "Offer Accepted" || status === "Declined") return;  // it will help preventing rolling back to old state
  //   setModalContent(content)
  //   setModalIsOpen(true)
  // }

  // const closeModal = () => {
  //   setModalIsOpen(false)
  // }

  // const handleSureClick = () => {
  //   if (modalContent === 'Accept') {
  //     // router.push(`/${<Feedback />}`)
  //     setStatus('Offer Accepted')
  //   } else if (modalContent === 'Decline') {
  //     setStatus('Declined')
  //   }

  //   closeModal()
  // }

  // const handleLaterClick = () => {
  //   closeModal() // Close the modal
  // }

  // const incrementClick = () => {
  //   setCurrentStep(currentStep + 1)
  // }

  // console.log('data', data[0].jobstatus , withdrawn , setCurrentStep)

  return (
    <div>
      {!isRequestDeclined && <div className={`${styles['act-cardlg']} act-border-rec p-0`}>

        <div
          className={`${styles['act-cardlg__header']} act-card-gradient act-card-gradient--transparent h-100`}
        >
          <CompanyCard
            companycard="horizontal"
            jobposition={data ? data[0]?.candidate_role : "CFO"}
            logoUrl={data ? data[0]?.company_logo : teslaIcon}
            location={data ? data[0].location : "India"}
          />
          <div className={styles['act-cardlg__header-right']}>
            {isRequestSent && (
              <>
                <button className={`${styles['act-connection-decline']}`} onClick={() => handleConnectionAction('Decline')}>
                  Decline
                </button>
                <button
                  className={`act-btn act-btn-primary ${styles['act-modaloveride-btn']} ${styles['act-accepted-connection']}`}
                  onClick={() => handleConnectionAction('Accepted')}
                >
                  Accept Connection
                </button>
              </>
            )}
            {isRequestAccept &&
              (
                <button
                  className={`act-btn act-btn-primary ${`${styles['act_withdraw_connection']}`}`}
                  onClick={() => handleConnectionAction('Withdrawn')}
                >
                  Withdraw connection
                </button>
              )}
            {isRequestDeclined && <span
              className="fs-18 fw-semibold txt-red"
            >
              Decline
            </span>}
          </div>
          {/* <div className={styles['act-cardlg__header-right']}>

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

            {data[0].jobstatus === "Need to Apply" && (
              <button
                className={`act-btn act-btn-primary ${styles['act-modaloveride-btn']
                  } ${status === 'Need to Apply'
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
                className={`act-btn act-btn-primary ${styles['act-modaloveride-btn']
                  } ${status === 'Offer Accepted'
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
                  className={`act-btn act-btn-primary ${withdrawn === 'Withdraw Connection'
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
          </div> */}
        </div>


        <div className={styles['act-cardlg__body']}>

          {/* <CateogrieSteps totalSteps={5} currentStep={2} categorySteps={1} />  */}
          <div
            dangerouslySetInnerHTML={{
              __html: `${(data && data[0].job_content)}`,
            }}
            className="${`${styles['act-unorderlist']} pt-2 pt-md-3`}"
          />
        </div>
      </div>}
    </div>

  )
}
export default Comapnies
