// pages/onboarding/role/[role].tsx
import React, { useState } from 'react'
import { useRouter } from 'next/router'
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods'
import MatchSuit from '../../../../Companydashboard/dashboard/MatchSuit'
import { getConnectData } from '../../../api/dashboard'

const MatchedPage = () => {
    const router = useRouter()
    const { match, userData } = router.query
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState<boolean>(true);
    let userDataObj: any = null; // Declare userDataObj here

console.log(loading)
    if (userData) {
        try {
            const userDataString = Array.isArray(userData) ? userData.join(',') : userData.toString(); // Convert to string
            userDataObj = JSON.parse(userDataString); // Parsing JSON string to object
        } catch (error) {
            console.error("Error parsing userData:", error);
        }
    }


    React.useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                const response = await getConnectData(userDataObj?._id);
                if (response && response.data) {
                    setData(response.data);
                } else {
                    console.error('Empty response data');
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };

        if (userDataObj?._id) {
            fetchData();
        }
    }, [userDataObj?._id]);

    //removing border
    useRemoveBodyBorder()

  

    const renderExeSpecificComponents = () => {
        switch (match) {
            case 'CLevelSuccessor':
                return <MatchSuit userData={data?.data} />

            default:
                return <p>Invalid role</p>
        }
    }

    return <div>{renderExeSpecificComponents()}</div>
}

export default MatchedPage
