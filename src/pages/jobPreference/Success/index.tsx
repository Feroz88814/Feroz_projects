import React from 'react'
import Image from 'next/image'
import Logo from '../../../../public/images/svg/full_logo.svg'
import { Container } from 'react-bootstrap'
import styles from '../../../JobPreferences/jobpreference.module.scss'
import AllSetIcon from '../../../../public/images/JobPreference/all-set-icon.svg'
import { useRouter } from 'next/router'
import { isuserLoggedIn } from '../../../Components/Common/Methods'

function Index() {
  const router = useRouter()

  const handleGoToDashboard = () => {
    if (isuserLoggedIn()) {
      router.push('/executive-dashboard/dashboard')
    } else {
      router.push('/executive-dashboard/dashboard')
    }
  }

  return (
    <div>
      <Container>
        <a href="#">
          <Image src={Logo} alt="logo" />
        </a>
        <div className={styles.all_set_sec}>
          <figure>
            <Image src={AllSetIcon} alt="all-set-icon" />
          </figure>
          <h2>All Set!</h2>
          <p>You can find all the updates in the News tab in the Dashboard.</p>
          <div>
            <button
              type="button"
              className="act-btn act-btn-primary fs-16"
              onClick={handleGoToDashboard}
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </Container>
    </div>
  )
}

export default Index
