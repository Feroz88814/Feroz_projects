import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import CFO from '../../../../Companydashboard/dashboard/Csuit/CFO';
import { useRemoveBodyBorder } from '../../../../Components/Common/Methods';

const RolesPage = () => {
  const router = useRouter();
  const { userData } = router.query;
  const [userDataObj, setUserDataObj] = useState(null);

  useEffect(() => {
    if (userData) {
      try {
        const userDataString = Array.isArray(userData) ? userData.join(',') : userData.toString();
        const parsedUserData = JSON.parse(userDataString);
        localStorage.setItem('userDataObj', JSON.stringify(parsedUserData));
        setUserDataObj(parsedUserData);
      } catch (error) {
        console.error("Error parsing userData:", error);
      }
    } else {
      const storedUserDataObj = localStorage.getItem('userDataObj');
      if (storedUserDataObj) {
        const parsedStoredUserData = JSON.parse(storedUserDataObj);
        setUserDataObj(parsedStoredUserData);
      }
    }
  }, [userData]);

  useRemoveBodyBorder();

  console.log(userDataObj, "daaa");

  return <div><CFO userData={userDataObj} /></div>;
};

export default RolesPage;
