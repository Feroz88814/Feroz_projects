import React from 'react'
import styles from './companies.module.scss'
import CompanyCard from '../../jobCard'
import {
  acceptConnectionRequest,
  offerAccept,
} from '../../../../../pages/api/dashboard'
import CustomModal from '../../../../Common/modal'
import Accepted from '../../modalPopups/Accepted'
import CateogrieSteps from '../../cateogrieSteps'
import { useRouter } from 'next/router'
import { CommonContext } from '../../../../Common/GlobalContext'
import { CapitalizeFirstLetter, showToast } from '../../../../Common/Methods'
import Decline from '../../modalPopups/Decline'

const Comapnies = ({ data, setActiveKey, setLoading, setStateChange }: any) => {
  const [modalIsOpen, setModalIsOpen] = React.useState(false)
  const [modalContent, setModalContent] = React.useState<any>()
  const [DeclineModal, setDeclineModal] = React.useState(false)
  const [contentModal, setContentModal] = React.useState<any>()
  const router = useRouter()
  const handleSureClick = () => {
    if (modalContent === 'Accept') {
      router.push(
        {
          pathname: '/executive-dashboard/feedback',
          query: { data: JSON.stringify(data), key: 'Accept' },
        },
        '/executive-dashboard/feedback',
      )
    } else if (modalContent === 'Decline') {
      router.push(
        {
          pathname: '/executive-dashboard/feedback',
          query: { data: JSON.stringify(data), key: 'Decline' },
        },
        '/executive-dashboard/feedback',
      )
    }

    closeModal()
  }

  const handleClick = async () => {
    if (contentModal === 'Accept') {
      acceptConnectionRequest({
        shortlisted_id: data[0].shortlisted_id,
        shortlisted_status: 'Accepted',
      }).then(() => {
        showToast('Successfully accepted the connection', 'success')
        setStateChange((prev: any) => !prev)
        setLoading(true)
        setTimeout(() => {
          setLoading(false)
        }, 5000)
      })
    } else if (contentModal === 'Decline') {
      acceptConnectionRequest({
        shortlisted_id: data[0].shortlisted_id,
        shortlisted_status: 'Decline',
      }).then(() => {
        showToast('Successfully declined the connection', 'success')
        setStateChange((prev: any) => !prev)
        setActiveKey('Closed')
      })
    } else if (contentModal === 'Withdrawn') {
      acceptConnectionRequest({
        shortlisted_id: data[0].shortlisted_id,
        shortlisted_status: 'Withdrawn',
      }).then(() => {
        showToast('Successfully withdrawn the connection', 'success')
        setStateChange((prev: any) => !prev)
        setActiveKey('Closed')
      })
    }

    modalClose()
  }

  const handleLaterClick = () => {
    closeModal()
  }

  const handleNoClick = () => {
    modalClose()
  }
  // const handleConnectionAction = (action: string) => {
  //   if (action === 'Accepted') {
  //     setLoading(true)
  //     acceptConnectionRequest({
  //       shortlisted_id: data[0].shortlisted_id,
  //       shortlisted_status: 'Accepted',
  //     })
  //       .then((res) => {
  //         showToast(res.data.message, 'success')
  //       })
  //       .catch((err) => showToast(err.message))
  //       .finally(() => setLoading(false))
  //   } else if (action === 'Decline') {
  //     setLoading(true)
  //     acceptConnectionRequest({
  //       shortlisted_id: data[0].shortlisted_id,
  //       shortlisted_status: 'Decline',
  //     })
  //       .then((res) => {
  //         showToast(res.data.message, 'success')
  //         setStateChange((prev: any) => !prev)
  //         if (action === 'Decline') {
  //           setActiveKey('Closed')
  //         }
  //       })
  //       .catch((err) => showToast(err.message))
  //       .finally(() => setLoading(false))
  //   }
  // }
  const handleConnectionAction = async (action: string) => {
    try {
      if (action === 'Accepted') {
        toggleDecline('Accept')
      } else if (action === 'Decline') {
        toggleDecline('Decline')
      } else if (action === 'Withdrawn') {
        toggleDecline('Withdrawn')
      } else {
        setLoading(true)
        await acceptConnectionRequest({
          shortlisted_id: data[0].shortlisted_id,
          offer_status: action,
        }).then(() => {
          setLoading(false)
          setStateChange((prev: any) => !prev)
        })
      }
    } catch (error) {
      console.error('Error:', error)
      // Handle error
    }
  }

  const handleAcceptOffer = async (action: string) => {
    try {
      if (action === 'Offer Accepted') {
        toggleModal('Accept')
        await offerAccept({
          shortlisted_id: data[0].shortlisted_id,
          offer_status: action,
        })
      } else if (action === 'Declined') {
        toggleModal('Decline')
        await offerAccept({
          shortlisted_id: data[0].shortlisted_id,
          offer_status: action,
        })
      } else {
        await offerAccept({
          shortlisted_id: data[0].shortlisted_id,
          offer_status: action,
        })
      }
    } catch (error) {
      console.error('Error:', error)
      // Handle error
    }
  }

  const toggleModal = (content: 'Accept' | 'Decline') => {
    setModalContent(content)
    setModalIsOpen(true)
  }
  const toggleDecline = (content: 'Accept' | 'Decline' | 'Withdrawn') => {
    setContentModal(content)
    setDeclineModal(true)
  }
  const isRequestSent = data && data[0]?.shortlisted_status === 'Request Sent'
  const isRequestDeclined =
    data && data[0]?.shortlisted_status === 'Request Declined'
  const isRequestAccept = data && data[0]?.shortlisted_status === 'Accepted'
  const isOfferAccepted = data && data[0]?.offer_status === 'Offer Sent'
  const isOfferAccept = data && data[0]?.offer_status === 'Offer Accepted'
  const isOfferDecline = data && data[0]?.offer_status === 'Declined'
  const isWithdrawn = data && data[0]?.shortlisted_status === 'Withdrawn'
  const isDecline = data && data[0]?.shortlisted_status === 'Decline'
  const progressBarStatus =
    isRequestSent && !isRequestAccept
      ? 1
      : isRequestSent && isRequestAccept && !isOfferAccepted && !isOfferAccept
        ? 2
        : isRequestAccept &&
            !isOfferAccept &&
            !isOfferAccepted &&
            !isOfferAccept
          ? 3
          : isRequestAccept && isOfferAccepted
            ? 4
            : isRequestAccept && isOfferAccept
              ? 5
              : 0
  //console.log(isRequestSent,"isRequestSent")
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

  const closeModal = () => {
    setModalIsOpen(false)
  }

  const modalClose = () => {
    setDeclineModal(false)
  }

  // const incrementClick = () => {
  //   setCurrentStep(currentStep + 1)
  // }

  // console.log('data', data[0].jobstatus , withdrawn , setCurrentStep)

  const { userDetails } = React.useContext(CommonContext)

  return (
    <div>
      {!isRequestDeclined && !isOfferDecline && !isWithdrawn && (
        <div className={`${styles['act-cardlg']} act-border-rec p-0`}>
          <div
            className={`${styles['act-cardlg__header']} act-card-gradient act-card-gradient--transparent h-100`}
          >
            <CompanyCard
              companycard="horizontal"
              jobposition={data ? data[0]?.candidate_role : 'CFO'}
              logoUrl={data[0]?.company_logo}
              location={data ? data[0].location : 'India'}
            />
            <div className={styles['act-cardlg__header-right']}>
              {isRequestSent && (
                <>
                  <button
                    className={`${styles['act-connection-decline']}`}
                    onClick={() => handleConnectionAction('Decline')}
                  >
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
                !isOfferAccepted &&
                !isOfferAccept &&
                !isOfferDecline && (
                  <button
                    className={`act-btn act-btn-primary ${`${styles['act_withdraw_connection']}`}`}
                    onClick={() => handleConnectionAction('Withdrawn')}
                  >
                    Withdraw connection
                  </button>
                )}
              {isRequestDeclined && (
                <span className="fs-18 fw-semibold txt-red">Decline</span>
              )}
              {isDecline && (
                <span className="fs-18 fw-semibold txt-red">Declined</span>
              )}
              {isWithdrawn && (
                <span className={styles['act-connection-decline']}>
                  Withdrawn
                </span>
              )}
            </div>
            <div className={styles['act-cardlg__header-right']}>
              {isOfferAccepted && !isOfferAccept && !isWithdrawn && (
                <button
                  className={`${styles['act-connection-decline']}`}
                  onClick={() => handleAcceptOffer('Declined')}
                >
                  Decline
                </button>
              )}
              {isOfferAccepted && !isOfferAccept && !isWithdrawn && (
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
                  onClick={() => handleAcceptOffer('Offer Accepted')}
                >
                  Accept Offer
                </button>
              )}

              <div className={styles['act-cardlg__header-right']}>
                {isOfferAccept && (
                  <span className={styles['act-accepted-sucess']}>
                    Offer Accepted
                  </span>
                )}
              </div>
              <div className={styles['act-cardlg__header-right']}>
                {isOfferDecline && (
                  <span className={styles['act-decline']}>Declined</span>
                )}
              </div>

              {/* {data[0].jobstatus === "In process" &&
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
              )} */}

              <CustomModal
                dynamicClass="act-modal-sm"
                isOpen={modalIsOpen}
                closeModal={closeModal}
                content={
                  <Accepted
                    onSureClick={handleSureClick}
                    onCloseModal={handleLaterClick}
                    type={modalContent}
                    data={data?.[0]}
                  />
                }
              />
              <CustomModal
                dynamicClass="act-modal-sm"
                isOpen={DeclineModal}
                closeModal={modalClose}
                content={
                  <Decline
                    onSureClick={handleClick}
                    onCloseModal={handleNoClick}
                    type={contentModal}
                    data={data?.[0]}
                  />
                }
              />
            </div>
          </div>

          <div className={styles['act-cardlg__body']}>
            <CateogrieSteps
              totalSteps={5}
              currentStep={progressBarStatus}
              categorySteps={1}
            />
            {data[0].job_content ? (
              <div
                dangerouslySetInnerHTML={{
                  __html: `${data && data[0].job_content}`,
                }}
                className="${`${styles['act-unorderlist']} pt-2 pt-md-3`}"
              />
            ) : (
              <div
                dangerouslySetInnerHTML={{
                  __html: `<p>Hello ${
                    CapitalizeFirstLetter(userDetails.first_name) +
                    ' ' +
                    CapitalizeFirstLetter(userDetails.last_name)
                  },<br/> 
                  We are searching for a ${data[0]
                    ?.candidate_role} to join our leadership team. Would you like to consider the opportunity? If you are interested, 
                  we would love to connect with you, provide more details and discuss next steps.</p>
                  <p>Please click the ‘Accept’ button to our reach-out if you want to procced further.
                  Looking forward to your response and further conversations.</p>
                  <p class='mt-2'>Best,<br>${data[0]?.ceo_name}</p>
                  `,
                }}
                className="${`${styles['act-unorderlist']} pt-2 pt-md-3`}"
              />
            )}
          </div>
        </div>
      )}
    </div>
  )
}
export default Comapnies
