import React, { useState } from 'react'
// import Button from 'react-bootstrap/Button'
import Image from 'next/image'
import DashboardLayout from '../../../../Companydashboard'
import HeadingComponent from '../../../Common/Title'
import styles from '../../dashboard.module.scss'
import Link from 'next/link'
import filterIcon from '../../../../../public/images/svg/dashboard/filter.svg'
import settingsIcon from '../../../../../public/images/svg/dashboard/settings.svg'
import TabsDasboard from './Tabsdasboard'
import TermsModal from '../../../../Companydashboard/Common/Termsmodal'

const Dashboard = () => {
  const [activeKey, setActiveKey] = useState<string>('')
  const [radioOptions, setRadioOptions] = useState<
    { id: number; label: string }[]
  >([])
  const [showCloseSearchModal, setShowCloseSearchModal] = useState(false)

  const handleTabChange = (key: string) => {
    setActiveKey(key)
  }

  const isCloseSearchVisible =
    activeKey === 'Shortlisted' || activeKey === 'Interview'

  const openCloseSearchModal = () => {
    const dynamicRadioOptions = [
      { id: 1, value: 1, label: 'I was just trying the platform' },
      {
        id: 2,
        value: 2,
        label: 'I was hoping for a longer list of candidates',
      },
      {
        id: 3,
        value: 3,
        label: 'Candidates did not really match my requirements',
      },
      { id: 4, value: 4, label: 'I need more data on each candidate' },
      { id: 5, value: 5, label: 'My reason is different. Here it is' },
      // Add more options as needed
    ]

    // Set the dynamic content and show the modal
    setRadioOptions(dynamicRadioOptions)
    setShowCloseSearchModal(true)
  }

  const closeSearchModal = () => {
    setShowCloseSearchModal(false)
  }

  return (
    <div>
      <DashboardLayout>
        <div className={`${styles['act-dashboard-list']} py-md-2`}>
          <HeadingComponent
            title="Current Search"
            crole="Chief Financial Officer"
          />
          <div className="act-btnContainer">
            {isCloseSearchVisible && (
              <a href="#" onClick={openCloseSearchModal}>
                Close Search
              </a>
            )}
            <Link className="act-btn act-border act-border-gray" href={''}>
              <Image src={filterIcon} alt="download icon" />
              <span>Filter</span>
            </Link>
            {!isCloseSearchVisible && (
              <Link className="act-btn act-border act-border-gray" href={''}>
                <Image src={settingsIcon} alt="download icon" />
                <span>Preferences</span>
              </Link>
            )}
          </div>
        </div>
        <TabsDasboard onTabChange={handleTabChange} />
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
          onClose={closeSearchModal}
        />
      )}
    </div>
  )
}

export default Dashboard
