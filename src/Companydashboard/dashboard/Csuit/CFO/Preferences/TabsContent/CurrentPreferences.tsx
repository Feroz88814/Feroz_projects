import React from 'react'
import styles from '../ModalContent/modal.module.scss'
import EditIcon from '../../../../../../../public/images/svg/EditIcon.svg'
import Image from 'next/image'
import {
  removeUnderscore,
  useWindowSize,
} from '../../../../../../Components/Common/Methods'

function CurrentPreferences({ userData, setActiveKey }: any) {
  const preferencesData = [
    {
      title: 'Target Companies',
      buttonText: 'Edit',
      preferences: [
        {
          name: 'Target Industry Sector',
          value: userData.target_industry ? userData.target_industry : '--',
        },
        // {
        //   name: 'Target Market Cap Range',
        //   value: `$ ${userData.min_revenue / 1000000}M - $ ${
        //     userData.max_revenue / 1000000
        //   }M`,
        // },
        {
          name: 'Target Annual Revenue Range',
          value: `$ ${userData.min_revenue / 1000000 || '--'}M - $ ${
            userData.max_revenue / 1000000 || '--'
          }M`,
        },
        {
          name: `Your ${
            userData?.candidate_type !== 'c-suite-successor'
              ? userData?.candidate_role.match(/\((.*?)\)/)?.[1]
              : userData?.candidate_role
          } is expected to focus on these areas`,
          value: userData.expected_focus_area
            ? userData.expected_focus_area.join(',')
            : [
                'Margin Expansion',
                'M&A Experience',
                'Controls & Risk Management',
              ],
        },
      ],
    },
    {
      title: 'Role Information',
      buttonText: 'Edit',
      preferences: [
        {
          name: 'Minimum years of work experience at a VP level or above',
          value: userData.min_experience_in_role
            ? userData.min_experience_in_role + ' years'
            : '0 year',
        },
        { name: 'Candidate Role', value: userData.candidate_role },
        { name: 'Candidate Type', value: userData.candidate_type },
      ],
    },
  ]
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  return (
    <div style={!isDesktop ? { height: '1100px' } : {}}>
      {preferencesData &&
        preferencesData.map((section, index) => (
          <div key={index} className={`${styles.preferenceType} px-4 pt-4`}>
            <div className="d-flex justify-content-between mb-4">
              <p className="fs-18 fw-medium txt-blue-70">{section.title}</p>
              <button
                onClick={() => setActiveKey(section.title)}
                className={`${styles.btn_edit} fs-16 fw-medium txt-blue-50 border-0 d-flex gap-2`}
              >
                {section.buttonText}{' '}
                <Image src={EditIcon} alt="" className="" />
              </button>
            </div>
            <div className="d-flex flex-wrap">
              {section.preferences &&
                section.preferences.map((preference, preferenceIndex) => (
                  <div
                    key={preferenceIndex}
                    className={`${styles.preference_list} mb-2`}
                  >
                    <p className="fs-16 fw-medium mb-2">{preference.name}</p>
                    {Array.isArray(preference.value) ? (
                      <ul className="d-flex flex-wrap">
                        {preference.value.map((item, itemIndex) => (
                          <li key={itemIndex} className="me-3 mb-3">
                            <div className={`${styles.grdient_bg}`}>
                              <p className="fs-18 fw-semibold">
                                {removeUnderscore(item)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <ul className="d-flex flex-wrap">
                        <li className="me-3 mb-3">
                          <div className={`${styles.grdient_bg}`}>
                            <p className="fs-18 fw-semibold">
                              {preference.value}
                            </p>
                          </div>
                        </li>
                      </ul>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}
    </div>
  )
}

export default CurrentPreferences
