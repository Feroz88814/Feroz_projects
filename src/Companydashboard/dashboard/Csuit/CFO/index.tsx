import React, { useState } from 'react'
import Image from 'next/image'
import DashboardLayout from '../../../../Companydashboard'
import styles from '../../dashboard.module.scss'
import filterIcon from '../../../../../public/images/svg/dashboard/filter.svg'
import settingsIcon from '../../../../../public/images/svg/dashboard/settings.svg'
import TabsDasboard from './Tabsdasboard'
import TermsModal from '../../../../Companydashboard/Common/Termsmodal'
import { useRouter } from 'next/router'
import Modal from './Preferences/ModalContent'
import FilterModal from '../CFO/FilterModal'
import BackIcon from '../../../../Components/Common/BackIcon'
import HeadingComponent from '../../../Common/Title'
import ModalOverlay from '../../../../Onboarding/Common/screenOverlay'
import { Dropdown } from 'react-bootstrap'
import ThreeDots from '../../../../Components/ThreeDots'
import { useWindowSize } from '../../../../Components/Common/Methods'
import MobileFilter from './Preferences/MobileFilter'

const Dashboard = ({ userData }: any) => {
  const [show, setShow] = useState(false)
  const [shows, setShows] = useState(false)
  const handleShow = () => setShow(true)
  const handleShoww = () => setShows(true)
  const handleClos = () => setShows(false)
  const handleClose = () => setShow(false)
  const router = useRouter()
  const [activeKey, setActiveKey] = useState<string>('')
  const [radioOptions, setRadioOptions] = useState<
    { id: number; value: string; label: string }[]
  >([])
  const [showCloseSearchModal, setShowCloseSearchModal] = useState(false)
  const handleTabChange = (key: string) => {
    localStorage.setItem('tabKeys', key)
    setActiveKey(key)
  }
  const [loading, setLoading] = React.useState(false)

  const checkShortlistedStatus = (userData: any) => {
    return userData?.length > 0
      ? userData?.some(
          (user: any) =>
            user.offer_status === 'Offer Accepted' &&
            user.record_status !== 'inactive',
        )
      : true
  }

  // const isCloseSearchVisible =
  //   activeKey === 'All CFO’s' ||
  //   activeKey === 'Shortlisted' ||
  //   activeKey === 'Selected' ||
  //   activeKey === 'Interview' ||
  //   activeKey === 'Offer Declined'

  const openCloseSearchModal = () => {
    const dynamicRadioOptions = [
      {
        id: 1,
        value: 'I was just trying the platform',
        label: 'I was just trying the platform',
      },
      {
        id: 2,
        value: 'I was hoping for a longer list of candidates',
        label: 'I was hoping for a longer list of candidates',
      },
      {
        id: 3,
        value: 'Candidates did not really match my requirements',
        label: 'Candidates did not really match my requirements',
      },
      {
        id: 4,
        value: 'I need more data on each candidate',
        label: 'I need more data on each candidate',
      },
      {
        id: 5,
        value: 'My reason is different. Here it is',
        label: 'My reason is different. Here it is',
      },
    ]

    setRadioOptions(dynamicRadioOptions)
    setShowCloseSearchModal(true)
  }
  const [selectedRadioOption, setSelectedRadioOption] =
    useState<string>('All CFO’s')
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const handleCloseSearch = (selectedOption: string) => {
    setSelectedRadioOption(selectedOption)
    setShowCloseSearchModal(false)
    console.log('Selected Radio Option:', selectedRadioOption)
    router.push('/companieslite/feedback')
  }

  const handleCloseModal = () => {
    setShowCloseSearchModal(false)
  }

  const [filterData, setFilterData] = useState<any[]>([]) // State to hold filtered data

  const [apiData, setApiData] = useState<any[]>([])

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedRadioOption(event.target.value)
  }
  const handleCloseFilterModal = () => {
    setIsFilterModalOpen(false)
  }

  const handlePrevStep = () => {
    router.push('/companieslite/currentsearch')
  }

  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  const isCloseSearchVisible = apiData && !checkShortlistedStatus(apiData)

  return (
    <div>
      <DashboardLayout>
        <div
          className={`${styles['act-dashboard-list']} flex-wrap gap-3 pb-md-2 pt-md-4`}
        >
          <div className="d-flex">
            <div>
              <BackIcon
                strokeColor="#000000"
                className={styles.act_backBtn1}
                onClick={handlePrevStep}
              />
            </div>
            <HeadingComponent
              title="Shortlisted"
              crole={userData && userData.candidate_role}
            />
          </div>
          <div>
            {!isDesktop && (
              <Dropdown>
                <Dropdown.Toggle variant="link" bsPrefix="p-0">
                  <ThreeDots />
                </Dropdown.Toggle>
                <Dropdown.Menu>
                  <Dropdown.Item onClick={handleShoww}>
                    <Image
                      src={filterIcon}
                      alt="download icon"
                      style={{ marginRight: '5px' }}
                    />
                    Filter
                  </Dropdown.Item>
                  <Dropdown.Item onClick={handleShow}>
                    <Image
                      src={settingsIcon}
                      alt="download icon"
                      style={{ marginRight: '5px' }}
                    />
                    Preferences
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            )}
          </div>
          {isDesktop && (
            <div
              className={
                isCloseSearchVisible
                  ? 'act-btnContainer flex-column d-flex gap-2'
                  : 'act-btnContainer'
              }
              style={
                isCloseSearchVisible ? { height: '7vh', textAlign: 'end' } : {}
              }
            >
              {isCloseSearchVisible && (
                <a
                  className={`${styles['close_righside']}`}
                  href="#"
                  onClick={openCloseSearchModal}
                >
                  Close Search
                </a>
              )}
              <div>
                {apiData.length > 1 && (
                  <div
                    className={'act-btn act-border act-border-gray mx-3'}
                    onClick={() => setIsFilterModalOpen(true)}
                  >
                    <Image src={filterIcon} alt="download icon" />
                    <span>Filter</span>
                  </div>
                )}
                {isDesktop && (
                  <FilterModal
                    isOpen={isFilterModalOpen}
                    onClose={handleCloseFilterModal}
                    activeKey={activeKey}
                    setFilterData={setFilterData}
                    filterData={filterData}
                    apiData={apiData}
                    setApiData={setApiData}
                  />
                )}

                {/* {!isCloseSearchVisible && ( */}
                <div
                  className="act-btn act-border act-border-gray"
                  onClick={handleShow}
                >
                  <Image src={settingsIcon} alt="download icon" />
                  <span>Preferences</span>
                </div>
                {/* )} */}
              </div>
            </div>
          )}
        </div>
        <TabsDasboard
          onTabChange={handleTabChange}
          activeKey={activeKey}
          userData={userData}
          setFilterData={setFilterData}
          setApiData={setApiData}
          filterData={filterData}
          setLoading={setLoading}
          loading={loading}
        />
      </DashboardLayout>

      <TermsModal
        show={showCloseSearchModal}
        headingContent={[
          'We noticed that you did not progress with your search.',
          'You must have good reason.',
        ]}
        content={radioOptions}
        buttonText="Close Search"
        showCloseSearchButton={true}
        onSubmit={handleCloseSearch}
        onCancel={handleCloseModal}
        handleRadioChange={handleRadioChange}
        userData={userData}
      />

      <Modal
        show={show}
        handleClose={handleClose}
        userData={userData}
        setLoading={setLoading}
      />
      {!isDesktop && (
        <MobileFilter
          show={shows}
          handleClose={handleClos}
          setFilterData={setFilterData}
          filterData={filterData}
          apiData={apiData}
          setApiData={setApiData}
          activeKey={activeKey}
        />
      )}
      {loading && <ModalOverlay />}
    </div>
  )
}

export default Dashboard
