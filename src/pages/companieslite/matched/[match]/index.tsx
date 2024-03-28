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
    let userDataObj: any = null;

    console.log(loading, match)

    React.useEffect(() => {
        if (userData) {
            try {
                const userDataString = Array.isArray(userData) ? userData.join(',') : userData.toString();
                userDataObj = JSON.parse(userDataString);
                localStorage.setItem('userDataObj', JSON.stringify(userDataObj)); // Save userDataObj to localStorage
            } catch (error) {
                console.error("Error parsing userData:", error);
            }
        } else {
            // If userData is null, check localStorage for previously saved userDataObj
            const storedUserDataObj = localStorage.getItem('userDataObj');
            if (storedUserDataObj) {
                userDataObj = JSON.parse(storedUserDataObj);
            }
        }
    }, [userData]);

    React.useEffect(() => {
        const fetchData = async () => {
            try {
                setLoading(true);
                if (userDataObj && userDataObj._id) { // Check if userDataObj is not null and has _id property
                    const response = await getConnectData(userDataObj._id);
                    if (response && response.data) {
                        setData(response.data);
                    } else {
                        console.error('Empty response data');
                    }
                }
                setLoading(false);
            } catch (error) {
                console.error('Error fetching data:', error);
                setLoading(false);
            }
        };

        if (userDataObj && userDataObj._id) {
            fetchData();
        }
    }, [userDataObj]);


    //removing border
    useRemoveBodyBorder()




    return <div><MatchSuit userData={data?.data} /></div>
}

export default MatchedPage
