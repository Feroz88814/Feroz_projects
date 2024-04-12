import React from 'react'
import Image from 'next/image'
import styles from './MyTable.module.scss'
import { connectRequest } from '../../../../pages/api/companiesOnboarding';
const AnswerTypeMapping: Record<string, string> = {
    "number-of-employees-in-my-comapany": "Employee Size",
    "my-total-years-of-work-experience-are": "Total Work Experience",
    "during-my-career-i-have-worked-in-these-industry-groups": "Work in Industry",
    "my-companies-annual-revenue": "Company’s Annual Revenue",
    "i-have-been-in-my-role": "Years in Current Role"

};

const TableContent1 = (userData: any) => {
    const [user, setUser] = React.useState<any>(null);
    const [data, setData] = React.useState<any>(null);

    const [requestSentMap, setRequestSentMap] = React.useState<Record<string, string>>({});
    console.log(userData.userData)
    console.log(data)

    React.useEffect(() => {
        if (typeof window !== 'undefined') {
            const userDetails: any = localStorage.getItem('userDetails');
            setUser(JSON.parse(userDetails));
            const storedRequests: any = localStorage.getItem('sentRequests');
            if (storedRequests) {
                setRequestSentMap(JSON.parse(storedRequests));
            }
        }
    }, []);

    const handleClick = async (userId: string, searchId: string) => {
        try {
            const params = {
                company_id: user?.company_id,
                user_id: userId,
                search_id: searchId
            };
            const response = await connectRequest(params);
            setData(response?.data?.data?.[0]);
            window.location.reload();
            const updatedStatus = requestSentMap[userId] === "Request Sent" ? "Request Declined" : "Request Sent";
            setRequestSentMap(prevState => ({
                ...prevState,
                [userId]: updatedStatus
            }));

        } catch (error) {
            console.error('Error connecting:', error);
        }
    };
    const renderButton = (shortlistedStatus: string, userId: string, searchId: string) => {
        if (shortlistedStatus === "Request Sent") {
            return (
                <button
                    type='button'
                    className="act-btn act-btn-primary fs-12 m-3 w-100"
                    onClick={() => handleClick(userId, searchId)}
                >
                    Request Sent
                </button>
            );
        } else if (shortlistedStatus === "Request Declined") {
            return (
                <p className="fs-18 fw-semibold txt-red">Request Declined</p>
            );
        } else {
            return (
                <button
                    type='button'
                    className="act-btn act-btn-primary fs-12 m-3 w-100"
                    onClick={() => handleClick(userId, searchId)}
                >
                    Connect
                </button>
            );
        }
    };
    return (
        <div className='container-fluid'>

            {userData?.userData && userData?.userData?.map((item: any) => (
                <div key={item.searchdata._id}>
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
                                {ele?.answersData?.filter((column: any) => AnswerTypeMapping.hasOwnProperty(column.key_attribute))
                                    .map((column: any) => (
                                        <div
                                            key={column._id}
                                            className={`${styles.column} ${styles.rightBorder} p-3 px-3`}
                                        >

                                            <div className={`${styles.textHeading} fs-14`}>
                                                {AnswerTypeMapping[column.key_attribute] || column.key_attribute}
                                            </div>
                                            {
                                                column.key_attribute === 'number-of-employees-in-my-comapany' ?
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
                                                                        <li className="fw-semibold my-2" key={item.id}>{item.replace(/_/g, ' ')}</li>
                                                                    ))}
                                                                </ul>
                                                                // <p className="fw-semibold my-2">{column?.answer?.map((item: any) => (item))}</p>
                                                            )
                                                            : (column.key_attribute === 'my-companies-annual-revenue' ?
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
                                    {renderButton(ele.shortlisted_status, ele.user_id, item.searchdata._id)}
                                </div>
                            </div>
                        ))}
                </div>
            ))
            }

        </div >
    )
}

export default TableContent1
