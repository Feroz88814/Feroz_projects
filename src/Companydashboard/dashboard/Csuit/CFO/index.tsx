import React, { useState } from 'react'
// import Button from 'react-bootstrap/Button'
import Image from 'next/image'
import DashboardLayout from '../../../../Companydashboard'
import styles from '../../dashboard.module.scss'
import Link from 'next/link'
import filterIcon from '../../../../../public/images/svg/dashboard/filter.svg'
import settingsIcon from '../../../../../public/images/svg/dashboard/settings.svg'
import TabsDasboard from './Tabsdasboard'
import TermsModal from '../../../../Companydashboard/Common/Termsmodal'
// import CompleteSearch from '../../../../pages/companieslite/completesearch'
import { useRouter } from 'next/router'
import Modal from './Preferences/ModalContent'
import FilterModal from '../CFO/FilterModal'
import BackIcon from '../../../../Components/Common/BackIcon'
import HeadingComponent from '../../../Common/Title'
const Dashboard = ({ userData }: any) => {
  const [show, setShow] = useState(false)
  const handleShow = () => setShow(true)
  const handleClose = () => setShow(false)
  const router = useRouter()
  // const [showFilterModal, setShowFilterModal] = useState(false)
  const [activeKey, setActiveKey] = useState<string>('')
  const [radioOptions, setRadioOptions] = useState<
    { id: number; value: string; label: string }[]
  >([])
  const [showCloseSearchModal, setShowCloseSearchModal] = useState(false)
  console.log(radioOptions, "content")
  const handleTabChange = (key: string) => {
    setActiveKey(key)
  }

  const isCloseSearchVisible =
    activeKey === 'Shortlisted' || activeKey === 'Interview'

  const openCloseSearchModal = () => {
    const dynamicRadioOptions = [
      { id: 1, value: "I was just trying the platform", label: 'I was just trying the platform' },
      {
        id: 2,
        value: "I was hoping for a longer list of candidates",
        label: 'I was hoping for a longer list of candidates',
      },
      {
        id: 3,
        value: "Candidates did not really match my requirements",
        label: 'Candidates did not really match my requirements',
      },
      { id: 4, value: "I need more data on each candidate", label: 'I need more data on each candidate' },
      { id: 5, value: "My reason is different. Here it is", label: 'My reason is different. Here it is' },
      // Add more options as needed
    ]

    // Set the dynamic content and show the modal
    setRadioOptions(dynamicRadioOptions)
    setShowCloseSearchModal(true)
  }
  const [selectedRadioOption, setSelectedRadioOption] = useState<string>('')
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false)
  const handleCloseSearch = (selectedOption: string) => {
    setSelectedRadioOption(selectedOption)
    setShowCloseSearchModal(false)
    console.log('Selected Radio Option:', selectedRadioOption)
    router.push('/companieslite/feedback')
  }

  const handleCloseModal = () => {
    setShowCloseSearchModal(false)
    console.log('Modal closed')
  }

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSelectedRadioOption(event.target.value)

  }
  const handleCloseFilterModal = () => {
    setIsFilterModalOpen(false)
  }
  const { croles } = router.query

  const handlePrevStep = () => {
    router.push('/companieslite/currentsearch')
  }

  const [filteredUserData, setFilteredUserData] = useState(userData);
  console.log(filteredUserData)
  // Function to filter user data
  const filterUserData = (options: any, years: number) => {
    // Implement your filtering logic here based on selected options and years
    // Example filtering logic:
    const filteredData = userData.filter((user: any) => {
      // Filtering based on options
      const optionCondition = options ? user.industry === options : true;
      // Filtering based on years
      const yearsCondition = user.workExperience >= years;
      return optionCondition && yearsCondition;
    });
    setFilteredUserData(filteredData);
  };
  console.log(filterUserData)

  return (
    <div>
      <DashboardLayout>
        <div
          className={`${styles['act-dashboard-list']} flex-wrap gap-3 pb-md-2 pt-md-4`}
        >
          <div className="d-flex ">
            <div
              className={styles.act_backBtn}
              style={{ marginTop: '5px' }}
              onClick={handlePrevStep}
            >
              <BackIcon strokeColor="#000000" />
            </div>
            <HeadingComponent
              title="Current Search"
              crole={userData && userData.candidate_role}
            />
          </div>
          <div
            className={
              isCloseSearchVisible
                ? 'flex-column d-flex gap-2'
                : 'act-btnContainer'
            }
            style={isCloseSearchVisible ? { height: '7vh' } : {}}
          >
            {isCloseSearchVisible && (
              <a className={`${styles['close_righside']}`} href="#" onClick={openCloseSearchModal}>
                Close Search
              </a>
            )}
            <Link
              className={
                isCloseSearchVisible
                  ? 'act-btn act-border act-border-gray p-2'
                  : 'act-btn act-border act-border-gray'
              }
              href={`/companieslite/officers/${croles}`}
              onClick={() => setIsFilterModalOpen(true)}
            >
              <Image src={filterIcon} alt="download icon" />
              <span>Filter</span>
            </Link>
            <FilterModal
              isOpen={isFilterModalOpen}
              onClose={handleCloseFilterModal}
              userData={userData}
            />
            {!isCloseSearchVisible && (
              <Link
                className="act-btn act-border act-border-gray"
                href={`/companieslite/officers/${croles}`}
                onClick={handleShow}
              >
                <Image src={settingsIcon} alt="download icon" />
                <span>Preferences</span>
              </Link>
            )}
          </div>
        </div>
        <TabsDasboard onTabChange={handleTabChange} userData={userData} />
      </DashboardLayout>

      {showCloseSearchModal && (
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
      )}

      {show && (
        <Modal show={show} handleClose={handleClose} userData={userData} />
      )}
    </div>
  )
}

export default Dashboard
