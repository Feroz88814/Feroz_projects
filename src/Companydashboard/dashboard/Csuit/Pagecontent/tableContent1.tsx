import React from 'react'
import Image from 'next/image'
import styles from './MyTable.module.scss'
import { connectRequest } from '../../../../pages/api/companiesOnboarding'
import Profile from '../../../../../public/images/profile.svg'

const AnswerTypeMapping: Record<string, string> = {
  'i-have-been-in-my-role': 'Years in Current Role',
  'i-have-been-in-my-role-3': 'Years in Current Role',
  'i-have-been-in-my-role-for': 'Years in Current Role',
  'my-experience Chief Executive Officer (CEO)': 'Years as CFO',
  'my-experience Chief Operating Officer (COO)': 'Years as COO',
  'my-experience Chief Data Officer (CDO)': 'Years as CDO',
  'my-experience Chief Financial Officer (CFO)': 'Years as CFO',
  'my-total-years-of-work-experience-are': 'Total Work Experience',
  // 'my-total-years-of-work-experience-are': 'Total Work Experience',
  'my-companies-annual-revenue': 'Company’s Annual Revenue',
  'my-companys-annual-revenue-is': 'Company’s Annual Revenue',
  'number-of-employees-in-my-comapany': 'Employee Size',
  'number-of-employees-in-my-company': 'Employee Size',
  'number-of-employees-in-my-comapany-2': 'Employee Size',
  // 'my-role-is': 'My Role',
}

const TableContent1 = ({ userData, setReload }: any) => {
  const [user, setUser] = React.useState<any>(null)
  const [connect, setConnect] = React.useState<boolean>(false)
  const [requestSentMap, setRequestSentMap] = React.useState<
    Record<string, string>
  >({})
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      setUser(JSON.parse(userDetails))
      const storedRequests: any = localStorage.getItem('sentRequests')
      if (storedRequests) {
        setRequestSentMap(JSON.parse(storedRequests))
      }
    }
  }, [])

  const handleClick = async (userId: string, searchId: string) => {
    setConnect(true)
    try {
      const params = {
        company_id: user?.company_id,
        user_id: userId,
        search_id: searchId,
      }
      await connectRequest(params)
      setReload(true)
      //setConnect(false)
      const updatedStatus =
        requestSentMap[userId] === 'Request Sent'
          ? 'Request Declined'
          : 'Request Sent'
      setRequestSentMap((prevState) => ({
        ...prevState,
        [userId]: updatedStatus,
      }))
    } catch (error) {
      console.error('Error connecting:', error)
    }
  }
  // const renderButton = (
  //     shortlistedStatus: string,
  //     userId: string,
  //     searchId: string,
  // ) => {
  //     if (shortlistedStatus === 'Request Sent') {
  //         return (
  //             <button
  //                 type="button"
  //                 className="act-btn act-btn-primary fs-12 m-3 w-100"
  //                 onClick={() => handleClick(userId, searchId)}
  //             >
  //                 Request Sent
  //             </button>
  //         )
  //     } else if (shortlistedStatus === 'Request Declined') {
  //         return <p className="fs-18 fw-semibold txt-red">Request Declined</p>
  //     } else if (shortlistedStatus === 'Accepted') {
  //         return <p className="fs-18 fw-semibold txt-green">Accepted</p>
  //     } else {
  //         return (
  //             <button
  //                 type="button"
  //                 className="act-btn act-btn-primary fs-12 m-3 w-100"
  //                 onClick={() => handleClick(userId, searchId)}
  //             >
  //                 Connect
  //             </button>
  //         )
  //     }
  // }
  const renderAnswer = (column: any) => {
    switch (column.key_attribute) {
      case 'my-total-years-of-work-experience-are':
      case 'my-experience Chief Executive Officer (CEO)':
      case 'my-experience Chief Operating Officer (COO)':
      case 'my-experience Chief Data Officer (CDO)':
      case 'my-experience Chief Financial Officer (CFO)':
      case 'i-have-been-in-my-role':
      case 'i-have-been-in-my-role-for':
      case 'i-have-been-in-my-role-3':
        return (
          <p className="fw-semibold my-md-2">
            {column.answer || 0} {column.answer <= 1 ? 'year' : 'years'}
          </p>
        )
      case 'number-of-employees-in-my-comapany':
      case 'number-of-employees-in-my-company':
      case 'number-of-employees-in-my-comapany-2':
        return <p className="fw-semibold my-md-2">{column.answer || '--'} </p>
      case 'my-companies-annual-revenue':
      case 'my-companys-annual-revenue-is':
        return <p className="fw-semibold my-md-2">${column.answer || '--'}</p>
      case 'industry-group-of-my-company':
      case 'my-direct-manager-is':
        return <p className="fw-semibold my-md-2">{column.answer || '--'}</p>
      case 'my-top-three-achievements':
        return (
          <ul className="my-md-2">
            {column.answer &&
              column.answer.map((achievement: string, index: number) => (
                <li key={index}>{achievement}</li>
              ))}
            {!column.answer && <li>--</li>}
          </ul>
        )
      default:
        return <p className="fw-semibold my-md-2">--</p>
    }
  }

  return (
    <div className="container-fluid px-4">
      {userData?.map((item: any) => (
        <div key={item.searchdata._id}>
          {item.users?.length === 0 ? (
            <p className="d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 ">
              NO DATA FOUND
            </p>
          ) : (
            item.users.map((ele: any) => (
              <div className={`${styles.customBox} my-4`} key={ele.id}>
                <div className="d-flex justify-content-between">
                  <Image
                    src={Profile}
                    alt="Profile icon"
                    width={80}
                    height={80}
                  />
                  <div className="d-md-none">
                    {ele.shortlisted_status === 'Request Sent' ? (
                      <button
                        type="button"
                        disabled
                        className={`${styles.request_button_color} act-btn act-btn-primary fs-12 m-3 w-100`}
                        // onClick={() =>
                        //   handleClick(ele.user_id, item.searchdata._id)
                        // }
                      >
                        Request Sent
                      </button>
                    ) : ele.shortlisted_status === 'Decline' ? (
                      <p className="fs-18 fw-semibold txt-red m-3 w-100">
                        Request Declined
                      </p>
                    ) : ele.shortlisted_status === 'Accepted' ? (
                      <p className="fs-18 fw-semibold text-success pt-2 m-3 w-100">
                        Accepted
                      </p>
                    ) : ele.shortlisted_status === 'Withdrawn' ? (
                      <p className="fs-18 fw-semibold txt-red pt-2 m-3 w-100">
                        Withdrawn
                      </p>
                    ) : connect ? (
                      <button
                        type="button"
                        className="act-btn act-btn-primary w-fit fs-12"
                      >
                        Loading...
                      </button>
                    ) : (
                      <button
                        type="button"
                        className="act-btn act-btn-primary w-fit fs-12"
                        onClick={() =>
                          handleClick(ele.user_id, item.searchdata._id)
                        }
                      >
                        Connect
                      </button>
                    )}
                  </div>
                </div>
                {Object.keys(AnswerTypeMapping)
                  .filter((keyAttribute) =>
                    ele.answersData.some(
                      (col: any) => col && col.key_attribute === keyAttribute,
                    ),
                  )
                  .map((keyAttribute) => {
                    const column = ele.answersData.find(
                      (col: any) => col && col.key_attribute === keyAttribute,
                    )
                    return (
                      <div
                        key={keyAttribute}
                        className={`${styles.column} ${styles.rightBorder} p-3 px-3 d-flex gap-2 d-lg-block`}
                      >
                        <div className={`${styles.textHeading} fs-14`}>
                          {AnswerTypeMapping[keyAttribute] || keyAttribute}
                        </div>
                        {column ? (
                          renderAnswer(column)
                        ) : (
                          <p className="fw-semibold my-md-2">--</p>
                        )}
                      </div>
                    )
                  })}
                <div className="d-none d-md-block">
                  {ele.shortlisted_status === 'Request Sent' ? (
                    <button
                      type="button"
                      className={`${styles.request_button_color} act-btn act-btn-primary fs-12 m-3 w-100`}
                      // onClick={() =>
                      //   handleClick(ele.user_id, item.searchdata._id)
                      // }
                      disabled
                    >
                      Request Sent
                    </button>
                  ) : ele.shortlisted_status === 'Decline' ? (
                    <p className="fs-18 fw-semibold txt-red m-3 w-100">
                      Request Declined
                    </p>
                  ) : ele.shortlisted_status === 'Accepted' ? (
                    <p className="fs-18 fw-semibold text-success pt-3 m-3 w-100">
                      Accepted
                    </p>
                  ) : ele.shortlisted_status === 'Withdrawn' ? (
                    <p className="fs-18 fw-semibold txt-red pt-3 m-3 w-100">
                      Withdrawn
                    </p>
                  ) : (
                    <button
                      type="button"
                      className="act-btn act-btn-primary fs-12 m-3 w-fit"
                      onClick={() =>
                        handleClick(ele.user_id, item.searchdata._id)
                      }
                    >
                      Connect
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  )
}

export default TableContent1
