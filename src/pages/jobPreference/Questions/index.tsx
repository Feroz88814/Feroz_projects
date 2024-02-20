import React from 'react'
import Leftvideo from '../../../Onboarding/Common/leftVideo'
import styles from '../../../Onboarding/Common/Onboarding.module.scss'
import Questions from '../../../JobPreferences/Questions'
// import Step1 from '../../../JobPreferences/Questions/Steps/step1'
import { useRemoveBodyBorder } from '../../../Components/Common/Methods'


function JobPreference() {
    //removing border
    useRemoveBodyBorder()

    React.useEffect(() => {
        setIsVideoSmall(true)
    }, [])

    const [isVideoSmall, setIsVideoSmall] = React.useState(false)

    return (
        <div
        className={`${styles.act_gridsplit} ${
            isVideoSmall ? styles['split-small'] : ''
        }`}
        >
        <Leftvideo />
            <Questions />
        </div>
    )
}

export default JobPreference