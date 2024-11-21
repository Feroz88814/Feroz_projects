import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Brandlogo from '../../../public/images/svg/mobile-logo.svg'
import {
  getBottomTitle,
  getUserTempToken,
  getUserdetails,
  updateRole,
  updateUserType,
} from '../api/onboarding'
import { showToast, useRemoveBodyBorder } from '../../Components/Common/Methods'
import UserProfile from '../../Components/Common/UserProfile'
import { getLoggedInUser } from '../api/dashboard'
import { CommonContext } from '../../Components/Common/GlobalContext'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import Link from 'next/link'
import Head from 'next/head'

const Leftvideo = dynamic(() => import('../../Onboarding/Common/leftVideo'), {
  ssr: false,
})

interface OnboardingOption {
  id: any
  value: string
  label: string
}

const onboardingOptions: OnboardingOption[] = [
  { id: 1, value: 'CEO', label: 'CEO' },
  { id: 2, value: 'CSuiteExecutive', label: 'C-Suite Executive' },
  { id: 3, value: 'CLevelSuccessor', label: 'C-Level Successor' },
]

const OnboardingIndexPage: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [userTemp, setUserTemp] = useState(null)
  const [bottomTitle, setBottomTitle] = useState<string | null>(null);
  const router = useRouter()

  const { userLoggedIn } = React.useContext(CommonContext)

  useRemoveBodyBorder()
  const [user, setUser] = useState<any>(null)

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

  const [loading, setLoading] = useState(false)

  const navigateToSelection = (option: string) => {
    router.push(
      {
        pathname: `/onboarding/${option}`,
        query: { uId: userTemp },
      },
      `/onboarding/${option}`,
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
    setSelectedOption(option)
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
  useEffect(() => {
    const fetchBottomTitle = async () => {
      try {
        setLoading(true);
        const response = await getBottomTitle();
        if (response?.data) {
          console.log('response', response?.data);
          setBottomTitle(response.data.onboarding.bottomText);
        } else {
          console.error('No data found in response:', response);
        }
      } catch (error) {
        console.error('Error fetching bottom title:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchBottomTitle();
  }, []);


  return (
    <div className={styles.act_gridsplit}>
      <Head>
        <title>Actualized | Let’s get started</title>
      </Head>
      <Leftvideo />
      <div className={styles.act_onboardContent}>
        <div className={styles.act_mobileLogo}>
          <Link href="/">
            <Image src={Brandlogo} alt="brand logo" />
          </Link>
        </div>
        <div className="d-flex justify-content-between">
          <h1
            className={`${styles.act_onboardheading} fs-26 fw-semibold act-textgradient--slide d-inline-block`}
          >
            Let’s get started
          </h1>
          <UserProfile />
        </div>
        <span
          className={`${styles.act_onboardtitle} fw-semibold d-block fs-20`}
        >
          I am a US-based:
        </span>
        <div
          className={`${styles.act_radiogroup1} act-custom-radio text-center flex-column`}
        >
          {onboardingOptions.map((option) => (
            <label
              className={`${styles.act_selectionlabel1} act-radiolabel ${user?.user_type === option.value
                ? 'act-selectionlabel-checked'
                : ''
                }`}
              key={option.value}
            >
              <input
                type="radio"
                name="onboardingOption"
                id={option.id}
                value={option.value}
                defaultChecked={selectedOption === option.value}
                checked={selectedOption === option.value}
                onChange={() => handleOptionClick(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
        <div style={{ minHeight: '200px' }}></div>
        <div className={styles.act_stepsFooter}>
          <p className={`${styles.act_usbased} fs-18`}>
            {/* Actualized is currently available exclusively to executives based in
            the US */}
            {bottomTitle}
          </p>
        </div>
        {loading && <ModalOverlay />}
      </div>
    </div>
  )
}

export default OnboardingIndexPage
