import React, { useEffect, useState } from 'react'
import styles from '../../Feedback/Common/Feedback.module.scss'
import Leftvideo from '../../Onboarding/Common/leftVideo'
import Link from 'next/link'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import { getLoggedInUser } from '../api/dashboard'
import { useRouter } from 'next/router'
import Image from 'next/image'
import {
  getBottomTitle,
  getUserTempToken,
  getUserdetails,
  updateRole,
  updateUserType,
} from '../api/onboarding'
import LoginForm from '../../Components/loginForm'
import Brandlogo from '../../../public/images/svg/mobile-logo.svg'
import { CommonContext } from '../../Components/Common/GlobalContext'
import Head from 'next/head'
interface FeedbackPage {
  id: number
  value: string
  label: string
  className?: string
}

const feedbackOptions: FeedbackPage[] = [
  {
    id: 1,
    value: 'Guest',
    label: 'Continue As Guest',
    className: styles["act-btn-primary"],
  },
  {
    id: 2,
    value: 'Existing',
    label: 'Existing User Login',
    className: styles["act-btn-outline"], 
  },
]

const feedback = () => {
  const [userTemp, setUserTemp] = useState(null)
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const { userLoggedIn } = React.useContext(CommonContext)

  useRemoveBodyBorder()
  const [user, setUser] = useState<any>(null)
  useEffect(() => {
    const body = document.body
    if (body) {
      body.classList.add('removeframeborder')
      return () => {
        body.classList.remove('removeframeborder')
      }
    }
  }, [])
  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userDetails: any = localStorage.getItem('userDetails')
      setUser(JSON.parse(userDetails))
    } else {
      const fetchData = async () => {
        const tempToken = await getUserTempToken()
        setUserTemp(tempToken?.data?.user_temp_id)
      }
      fetchData()
    }
  }, [])
const navigateToSelection = (option: string) => {
  const targetRoute = option === 'Existing' ? 'login' : option

  router.push(
    {
      pathname: `/feedback/${targetRoute}`,
      query: { uId: userTemp },
    },
    `/feedback/${targetRoute}`,
  )
}

  const modifyUserRole = (option: string) => {
    localStorage.removeItem('userDetails')
    getUserdetails()
      .then((res) => {
        localStorage.setItem(
          'userDetails',
          JSON.stringify(res?.data?.data?.[0]),
        )
        setLoading(false)
        navigateToSelection(option)
      })
      .catch((err) => {
        setLoading(false)
        showToast(err.message)
        localStorage.removeItem('actu_token')
      })
  }
  const handleOptionClick = async (option: string) => {
    setLoading(true)

    if (userLoggedIn) {
      updateRole(option)
        .then(() => modifyUserRole(option))
        .catch((error) => showToast(error.message))
    } else {
      const reqBody = {
        user_id: userTemp,
        user_type: option,
      }
      updateUserType(reqBody)
        .then(() => {
          setLoading(false)
          navigateToSelection(option)
        })
        .catch((error) => {
          setLoading(false)
          showToast('error', error)
        })
    }
  }
  return (
    <div className={styles.act_gridsplit}>
      <Head>
        <title>Actualized | Let’s get started</title>
      </Head>
      <Leftvideo />
      <div
        className={`${styles.act_onboardContent} ${styles.act_onboardContent__steps}`}
      >
        <div>
          <div className={styles.act_mobileLogo}>
            <Image src={Brandlogo} alt="brand logo" />
          </div>
          <h5
            className={`${styles.build_heading}  fs-26 fw-semibold act-textgradient--slide d-inline-block `}
          >
            Alex Turner has invited you to share feedback.
          </h5>
          <p className="text-gray-600 mb-6 mt-3 fw-semibold">
            Alex is building their Peers Insight Chart on Actualized and would 
            love <br/> your input. It only takes 2 quick steps to share your
            perspective on <br/> Alex’s top skills.
          </p>
        </div>

        {/* Footer content */}
        <div className={`${styles.act_userlabel} mt-auto`}>
          {feedbackOptions.map((option) => (
            <button
              key={option.id}
              type="button"
              className={`${styles.act_stepNext} act-btn ${option.className}`}
              onClick={() => handleOptionClick(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
        <div className={`${styles.act_stepsFooter} `}>
          <p className="fs-18 mt-3">
            Not sure how Actualized works?{' '}
            <Link
              className="act-link act-link--pri text-capitalize"
              href={'/contact'}
            >
              {' '}
              Explore here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default feedback
