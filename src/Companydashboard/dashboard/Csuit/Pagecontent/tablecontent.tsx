import React from 'react'
import Image from 'next/image'
import styles from './MyTable.module.scss'
const AnswerTypeMapping: Record<string, string> = {
  "cLEmployees": 'Employee Size',
  "yearsExp": 'Total Work Experience',
  "myRole": 'My Role',
  "revenue": 'Company’s Annual Revenue',
  "cRole": 'Years in Current Role'
};

const TableContent = (userData: any) => {
  console.log("anil", userData)

  return (
    <>

      {userData?.userData?.map((item: any) => (
        <div className="container" key={item.id}>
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
                {ele.answerdata.map((column: any, index: any) => (
                  <div
                    key={index}
                    className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
                  >
                    <div className={`${styles.textHeading} fs-14`}>
                      {AnswerTypeMapping[column.answer_type] || column.answer_type}
                    </div>
                    {column.answer_type === 'revenue' ? (
                      <p className="fw-semibold my-2">${column.answer}</p>
                    ) : column.answer_type === 'yearsExp' ? (
                      <p className="fw-semibold my-2">{column.answer} years</p>
                    ) : (
                      <p className="fw-semibold my-2">{column.answer}</p>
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

    </>
  )
}

export default TableContent
