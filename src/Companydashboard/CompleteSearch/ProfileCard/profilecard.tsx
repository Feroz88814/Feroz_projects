import React, { useEffect, useState } from 'react'
import ProflieHead from '../../dashboard/Csuit/CFO/Profilehead'
import James from '../../../../public/images/CFO/james.png'
import Icon from '../../../../public/images/CFO/company.png'
import Icon2 from '../../../../public/images/CFO/brief_case.png'
import Icon3 from '../../../../public/images/CFO/map.png'
import Email from '../../../../public/images/CFO/mail.png'

const profileData = [
    {
      title: 'Medi Tech',
      imageUrl: Icon,
    },
    {
      title: 'Financial Services',
      imageUrl: Icon2,
    },
    {
      title: 'Buffalo, New York',
      imageUrl: Icon3,
    },
  ]

function Profilecard() {
    const [tabKey, setTabKey] = useState<string | null>(null);

    useEffect(() => {
        // Check if localStorage is available before accessing it
        if (typeof window !== 'undefined') {
        const storedTabKey = localStorage.getItem('tabKeys');
        if (storedTabKey) {
            setTabKey(storedTabKey);
        }
        }
    }, []);

    return (
        <div>
            <ProflieHead 
            title="James Chapman"
            subTitle="Chief Financial Officer"
            imageUrl={James}
            profileData={profileData}
            email="jameschapman@meditech.org"
            emailIcon={Email}
            tabkey={tabKey}
            />
        </div>
    )
}

export default Profilecard