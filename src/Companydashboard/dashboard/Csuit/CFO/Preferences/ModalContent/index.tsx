import React, { lazy } from 'react'
import { Offcanvas } from 'react-bootstrap'
import styles from './modal.module.scss'
import MyTabsComponent from '../../../../../../Components/Common/navTabs'
// import MyTabsComponent from '../../../../Common/navTabs';
import Datafetch from '../../../../../../Onboarding/DataFetching'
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

function ModalContent({ show, handleClose }: any) {
  const { data } = Datafetch('c-suite-executive')
  const tabsData: TabData[] = [
    {
      eventKey: 'Current Preferences',
      title: 'Current Preferences',
      component: CurrentPreferences,
    },
    {
      eventKey: 'Target Companies',
      title: 'Target Companies',
      component: () => <TargetCompanies data={data} />,
    },
    {
      eventKey: 'Role Information',
      title: 'Role Information',
      component: RoleInformation,
    },
  ]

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
          <Offcanvas.Title>Preferences</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className={`${styles.preferencesModalBody} p-0`}>
          <div className={`${styles.preferencesTabs}`}>
            <MyTabsComponent tabs={tabsData} />
          </div>
        </Offcanvas.Body>
      </Offcanvas>
    </div>
  )
}

export default ModalContent
