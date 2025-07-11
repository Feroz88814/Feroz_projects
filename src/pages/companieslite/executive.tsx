import React, { useState, useEffect } from 'react'
import HeadingComponent from '../../Companydashboard/Common/Title'
import styles from '../../Companydashboard/dashboard/dashboard.module.scss'
import ProgressBar from '../../Companydashboard/Common/ProgressBar'
import { useRouter } from 'next/router'
import BackIcon from '../../Components/Common/BackIcon'
import TermsModal from '../../Companydashboard/Common/Termsmodal'
// import SpecificTermsImage from '../../../public/images/dashboard/terms_img.png'
import USAMapChart from '../../Components/Common/MapChart'
import dynamic from 'next/dynamic'
import { Col } from 'react-bootstrap'
import Datafetch from '../../Onboarding/DataFetching'
import { Gatekeeper } from '../../Components/Common/GateKeeper'
import { currencyFormat } from '../../Components/Common/Methods'
import Head from 'next/head'
import { sendAcceptAndSearchEmail } from '../api/companiesLite'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import FlickrLoader from '../../Companydashboard/Common/fickrLoader'

const DashboardLayout = dynamic(
  () => {
    return import('../../Companydashboard')
  },
  { ssr: false },
)

interface OnboardingOption {
  id: any
  value: string
  label: string
}

const onboardingOptions: OnboardingOption[] = [
  { id: 1, value: 'CSuiteLeader', label: 'C-Suite Leaders' },
  { id: 2, value: 'CLevelSuccessor', label: 'C-Level Successor' },
]

const Executive = () => {
  const router = useRouter()
  const [selectedOption, setSelectedOption] = useState<string | null>('')
  const [showTermsModal, setShowTermsModal] = useState(false) // State for managing modal visibility
  console.log('showTermsModal=========', showTermsModal)
  const [loading, setLoading] = useState<boolean>(false)
  const handleOptionClick = (option: string, label: string) => {
    setSelectedOption(option)
    router.push(
      {
        pathname: `/companieslite/executives/${option}`,
        query: { title: label },
      },
      `/companieslite/executives/${option}`,
    )
  }


  const withTimeout = (promise: Promise<any>, ms: number) => {
    const timeout = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('Request timed out')), ms),
    )
    return Promise.race([promise, timeout])
  }

  const handleSubmitTerms = async () => {
    setLoading(true)
    try {
      const res = await withTimeout(sendAcceptAndSearchEmail(), 10000) // 10 seconds
      if (res?.data?.success) {
        setShowTermsModal(false)
      } else {
        console.error('API returned unsuccessful response')
      }
    } catch (error) {
      console.error('Failed to send email:', error)
      // Optional: show toast or error message
    } finally {
      setLoading(false)
    }
  }

  const handlePrevStep = () => {
    router.push('/companieslite/dashboard')
  }

  const stepLabels = ['Select Role', 'Target Companies', 'Role Information']

  useEffect(() => {
    const isModalQueryParamPresent = router.query.modal === 'true'
    if (
      router.pathname === '/companieslite/executive' &&
      isModalQueryParamPresent
    ) {
      setShowTermsModal(true)
    }
  }, [router.pathname, router.query])

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedOption(event.target.value)
  }
  const { data } = Datafetch('c-level-leader')
  const getPriceAmt = data?.filter(
    (va: any) => va.keyAttr === 'pricing-for-companies',
  )
  const getAmt = getPriceAmt?.[0]?.onboardingOption?.[0]?.text_content

  const headingContent = (
    <>
      <p>Searching with Actualized is the modern way.</p>
      <h2>Fast, Secure, Easy, and Cost-Effective</h2>
    </>
  )

  const specificContent = (
    <ol className={`${styles['custom-list']} fw-medium`}>
      <li className="mb-3">
        You agree to pay a fee of {currencyFormat(getAmt)}, when you offer the
        job, within one year of starting this search, to any leader on the
        Actualized candidate list.
      </li>
      <li className="mb-3">
        If a leader, after accepting your offer, does not join, or leaves within
        six months, you can start another search, free of charge, for the same
        role.
      </li>
      <li className="mb-3">
        You agree not to share any information about candidates with any other
        organization at any time.
      </li>
      <li>For best results, search exclusively on Actualized.</li>
    </ol>
  )
  const paragraphParts = [
    `To fill your C-suite role, you can search current executives `,
    `and`,
    ` qualified successors—possibly from larger firms.`,
    `Start two searches: one for C-Suite Leaders, another for C-Suite Successor. You’ll access both pools in minutes.`,
    `Don’t worry—even with two search paths, you pay only once, and only if you hire.`,
  ]
  return (
    <div>
      <Gatekeeper>
        <Head>
          <title>Actualized | Acquire Talent</title>
        </Head>
        <DashboardLayout>
          <div className={styles['act-dashboard-head']}>
            <div className={styles.act_backBtn1} onClick={handlePrevStep}>
              <BackIcon />
            </div>
            <div className={styles['act-dashboard-content']}>
              <HeadingComponent
                title="Acquire New C-Level Executive"
                subTitle=" Let Actualized know your hiring preferences. We'll connect you with candidates that meet your criteria."
              />
            </div>
          </div>

          <div
            className={` ${styles['squareBoxesContainer']} d-flex justify-content-around gap-3 p-4`}
          >
            <Col xs={12} md={5}>
              <div className={`${styles['squareBox']} border h-100`}>
                <ProgressBar
                  currentStep={1}
                  stepLabels={stepLabels}
                  textAlign={true}
                />

                <h3 className="d-md-none fs-32 fw-semibold mt-3 ">
                  Select Role
                </h3>
                <div
                  className={`${styles.act_radiogroup} ${styles.button_label_mb} py-2`}
                >
                  {onboardingOptions.map((option) => (
                    <label
                      className={`${styles.act_selectionlabel} act-radiolabel ${
                        selectedOption === option.value
                          ? 'act-selectionlabel-checked'
                          : ''
                      }`}
                      key={option.value}
                    >
                      <input
                        type="radio"
                        name="onboardingOption"
                        id={option.id}
                        value={option.value}
                        defaultChecked={selectedOption === option.value}
                        checked={selectedOption === option.value}
                        onChange={() =>
                          handleOptionClick(option.value, option.label)
                        }
                      />
                      {option.label}
                    </label>
                  ))}
                </div>
                <div className="text-center px-3 pt-5">
                  <p className="fw-medium text-muted">
                    {paragraphParts[0]}
                    <strong>{paragraphParts[1]}</strong>
                    {paragraphParts[2]}
                    <br />
                    <br />
                    {paragraphParts[3]}
                    <br />
                    <br />
                    <span className="txt-blue-50">{paragraphParts[4]}</span>
                  </p>
                </div>
              </div>
            </Col>
            <Col xs={12} md={7} className="mt-3 mt-md-0 d-none d-lg-block">
              <div className={`${styles['squareBox']} border`}>
                <div className={styles.act_company_map}>
                  <USAMapChart className={styles.map} />
                </div>
              </div>
            </Col>
          </div>
          {showTermsModal && (
            <TermsModal
              show={showTermsModal}
              headingContent={headingContent}
              content={specificContent}
              buttonText="Accept & Start Search"
              onSubmit={handleSubmitTerms}
              showCloseSearchButton={false}
              handleRadioChange={handleRadioChange}
              accpet={true}
            />
          )}
          {loading && (
            <>
              <ModalOverlay />
              <FlickrLoader />
            </>
          )}
        </DashboardLayout>
      </Gatekeeper>
    </div>
  )
}

export default Executive
