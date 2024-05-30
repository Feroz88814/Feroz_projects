import React, { lazy } from 'react'
import { Offcanvas } from 'react-bootstrap'
import styles from './modal.module.scss'
import MyTabsComponent from '../../../../../../Components/Common/navTabs'
// import MyTabsComponent from '../../../../Common/navTabs';
import Datafetch from '../../../../../../Onboarding/DataFetching'
import BackIcon from '../../../../../../Components/Common/BackIcon'
const CurrentPreferences = lazy(
  () => import('../TabsContent/CurrentPreferences'),
)
const TargetCompanies = lazy(() => import('../TabsContent/TargetCompanies'))
const RoleInformation = lazy(() => import('../TabsContent/RoleInformation'))

interface TabData {
  eventKey: string
  title: string
  component: any
}

function ModalContent({ show, handleClose, userData, setLoading }: any) {
  // const { data } = Datafetch('c-suite-executive')
  const { data } = Datafetch('c-level-leader')
  const tabsData: TabData[] = [
    {
      eventKey: 'Current Preferences',
      title: 'Current Preferences',
      component: () => (
        <CurrentPreferences
          userData={userData}
          activeKey={activeKey}
          setActiveKey={setActiveKey}
        />
      ),
    },
    {
      eventKey: 'Target Companies',
      title: 'Target Companies',
      component: () => (
        <TargetCompanies
          userData={userData}
          data={data}
          handleClose={handleClose}
          setLoading={setLoading}
        />
      ),
    },
    {
      eventKey: 'Role Information',
      title: 'Role Information',

      component: () => (
        <RoleInformation
          userData={userData}
          data={data}
          handleClose={handleClose}
          setLoading={setLoading}
        />
      ),
    },
  ]

  const [activeKey, setActiveKey] = React.useState(tabsData[0]?.eventKey)

  return (
    <div>
      <Offcanvas
        className={`${styles.preferencesModal}`}
        show={show}
        onHide={handleClose}
        placement="end"
      >
        <Offcanvas.Header
          className={`${styles.preferencesModalHead} py-3 px-4`}
          closeButton
        >
          <Offcanvas.Title className={styles.modalhead}>
            <BackIcon
              strokeColor="#000000"
              onClick={handleClose}
              className={styles.backicon_style}
            />
            Preferences
          </Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className={`${styles.preferencesModalBody} p-0`}>
          <div className={`${styles.preferencesTabs}`}>
            <MyTabsComponent
              tabs={tabsData}
              propactiveKey={activeKey}
              propsetActiveKey={setActiveKey}
            />
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  )
}

export default ModalContent
