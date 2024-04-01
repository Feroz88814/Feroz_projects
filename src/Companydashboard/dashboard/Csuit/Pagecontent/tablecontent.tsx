import React from 'react'
import Image from 'next/image'
import styles from './MyTable.module.scss'
const AnswerTypeMapping: Record<string, string> = {
  "number-of-employees-in-my-company": "Employee Size",
  "my-total-years-of-work-experience-are": "Total Work Experience",
  "during-my-career-i-have-worked-in-these-industry-groups": "Work in Industry",
  "my-top-three-achievements": "Top Achievements",
  "in-the-last-three-years-the-market-cap-of-my-company-grew-by": "Market Growth Rate",
  "my-role-is": "My Role",
  "my-companies-annual-revenue": "Company’s Annual Revenue",
  "i-have-been-in-my-role": "Years in Current Role"

};

const TableContent = (userData: any) => {

  return (
    <div className='container-fluid'>

      {userData?.userData && userData?.userData?.map((item: any) => (
        <div key={item.id}>
          {item.users?.length === 0 ? <p className='d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 '>NO DATA FOUND</p> :
            item.users.map((ele: any) => (
              <div className={`${styles.customBox} mt-4`} key={ele.id}>
                <div>
                  <Image
                    src={ele?.user_profile}
                    alt="download icon"
                    width={80}
                    height={80}
                  />
                </div>
                {ele?.answersData?.map((column: any, index: any) => (
                  <div
                    key={index}
                    className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
                  >
                    <div className={`${styles.textHeading} fs-14`}>
                      {AnswerTypeMapping[column.key_attribute] || column.key_attribute}
                    </div>
                    {column.key_attribute === 'number-of-employees-in-my-company' ?
                      (
                        <p className="fw-semibold my-2">{column?.answer}</p>
                      ) : column.key_attribute === 'my-total-years-of-work-experience-are' ?
                        (
                          <p className="fw-semibold my-2">{column?.answer} years</p>
                        ) :

                        column.key_attribute === "during-my-career-i-have-worked-in-these-industry-groups" ?
                          (
                            <ul>
                              {column?.answer?.map((item: any) => (
                                <li className='fw-semibold my-2'>{item}</li>
                              ))}
                            </ul>
                            // <p className="fw-semibold my-2">{column?.answer?.map((item: any) => (item))}</p>
                          )
                          :
                          (column.key_attribute === "my-top-three-achievements" ? (<ul>
                            {column?.answer?.map((item: any) => (
                              <li className='fw-semibold my-2'>{item}</li>
                            ))}
                          </ul>)
                            : column.key_attribute === 'in-the-last-three-years-the-market-cap-of-my-company-grew-by' ?
                              (
                                <p className="fw-semibold my-2">{column?.answer}</p>
                              ) : column.key_attribute === 'my-role-is' ?
                                (
                                  <p className="fw-semibold my-2">{column?.answer}</p>
                                ) : column.key_attribute === 'my-companies-annual-revenue' ?
                                  (
                                    <p className="fw-semibold my-2">${column?.answer}</p>
                                  ) :
                                  column.key_attribute === 'i-have-been-in-my-role' ?
                                    (
                                      <p className="fw-semibold my-2">{column?.answer} years</p>
                                    ) : null
                          )}
                  </div>
                ))}
                <div>
                  <button
                    type="submit"
                    className="act-btn act-btn-primary fs-12 m-3 w-100"
                  >
                    Connect
                  </button>
                </div>
              </div>
            ))}
        </div>
      ))}

    </div>
  )
}

export default TableContent
