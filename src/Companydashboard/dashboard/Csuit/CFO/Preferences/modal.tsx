import React, {  } from 'react'
import { Offcanvas } from 'react-bootstrap'
import styles from './modal.module.scss'
// import MyTabsComponent from '../../../../../Components/Common/navTabs'
// import MyTabsComponent from '../../../../Common/navTabs';

// const CurrentPreferences = lazy(() => import('./TabsContent/CurrentPreferences'))
// const TargetCompanies = lazy(() => import('./TabsContent/TargetCompanies'))
// const RoleInformation = lazy(() => import('./TabsContent/RoleInformation'))  


function Modal({show, handleClose} : any)  {
// const tabsData = [
//   { eventKey: 'Current Preferences', title: 'Current Preferences', component: CurrentPreferences },
//   { eventKey: 'Target Companies', title: 'Target Companies', component: TargetCompanies },
//   { eventKey: 'Role Information', title: 'Role Information', component: RoleInformation },
// ]

    
    return (
        <div>
            <Offcanvas className={`${styles.preferencesModal}`} show={show} onHide={handleClose} placement='end'>
                <Offcanvas.Header className={`${styles.preferencesModalHead} py-3 px-4`} closeButton>
                    <Offcanvas.Title>Preferences</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body className={`${styles.preferencesModalBody} p-0`}>
                    {/* <div className={`${styles.preferencesTabs}`}>
                        <MyTabsComponent tabs={tabsData} />
                    </div> */}
                    <h2>hello</h2>

                </Offcanvas.Body>
            </Offcanvas>
        </div>
    )
}

export default Modal