import React from 'react'
import { Offcanvas } from 'react-bootstrap'
import styles from './modal.module.scss'

function Modal({show, handleClose} : any)  {
    const preferencesData = [
        {
          title: "Target Companies",
          buttonText: "Edit",
          preferences: [
            { name: "Target Industry Sector", value: "Financial Services" },
            { name: "Target Market Cap Range", value: "$ 5M - $ 10M" },
            { name: "Target Annual Revenue Range", value: "$ 5M - $ 10M" },
            { name: "Your COO is expected to focus on these areas", value: ["Margin Expansion", "M&A Experience", "Controls & Risk Management"] }
          ]
        },
        {
          title: "Role Information",
          buttonText: "Edit",
          preferences: [
            { name: "Minimum years of work experience at a VP level or above", value: "10 years" }
          ]
        }
      ];
    return (
        <div>
            <Offcanvas className={`${styles.preferencesModal}`} show={show} onHide={handleClose} placement='end'>
                <Offcanvas.Header className={`${styles.preferencesModalHead} py-3 px-4`} closeButton>
                    <Offcanvas.Title>Preferences</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body className={`${styles.preferencesModalBody} p-0`}>
                {preferencesData.map((section, index) => (
                <div key={index} className={`${styles.preferenceType} px-4 pt-4`}>
                    <div className='d-flex justify-content-between mb-4'>
                        <p className='fs-18 fw-medium txt-blue-70'>{section.title}</p>
                        <button className={`${styles.btn_edit} fs-16 fw-medium txt-blue-50 border-0`}>{section.buttonText} <img src="" alt="" /></button>
                    </div>
                    <div className='d-flex flex-wrap'>
                        {section.preferences.map((preference, preferenceIndex) => (
                        <div key={preferenceIndex} className={`${styles.preference_list} mb-2`}>
                            <p className="fs-16 fw-medium mb-2">{preference.name}</p>
                            {Array.isArray(preference.value) ? (
                            <ul className='d-flex flex-wrap'>
                                {preference.value.map((item, itemIndex) => (
                                <li key={itemIndex} className='me-3 mb-3'>
                                    <div className={`${styles.grdient_bg}`}>
                                        <p className='fs-18 fw-semibold'>{item}</p>
                                    </div>
                                </li>
                                ))}
                            </ul>
                            ) : (
                            <ul className='d-flex flex-wrap'>
                                <li className='me-3 mb-3'>
                                    <div className={`${styles.grdient_bg}`}>
                                        <p className='fs-18 fw-semibold'>{preference.value}</p>
                                    </div>
                                </li>
                            </ul>
                            )}
                        </div>
                        ))}
                    </div>
                </div>
                ))}
                </Offcanvas.Body>
            </Offcanvas>
        </div>
    )
}

export default Modal