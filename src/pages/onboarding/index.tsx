// pages/onboarding/index.tsx
import React, { useState, useEffect } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useRouter } from 'next/router'
import styles from '../../Onboarding/Common/Onboarding.module.scss'
import Brandlogo from '../../../public/images/svg/mobile-logo.svg'
import { getUserTempToken, updateUserType } from '../api/onboarding'
// import Leftvideo from '../../Onboarding/Common/leftVideo';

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
  const router = useRouter()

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
    const fetchData = async () => {
      const tempToken = await getUserTempToken()
      setUserTemp(tempToken?.data?.user_temp_id)
      console.log(tempToken?.data?.user_temp_id, 'tempToken')
    }
    fetchData()
  }, [])

  const handleOptionClick = async (option: string) => {
    const reqBody = {
      user_id: userTemp,
      user_type: option,
    }
    setSelectedOption(option)
    updateUserType(reqBody)
      .then((res: any) => {
        console.log('res', res.data)
        router.push(
          {
            pathname: `/onboarding/${option}`,
            query: { uId: userTemp },
          },
          `/onboarding/${option}`,
        )
      })
      .catch((error) => console.log('error', error))
  }

  // Condition for mobile

  return (
    <div className={styles.act_gridsplit}>
      <Leftvideo />
      <div className={styles.act_onboardContent}>
        <div className={styles.act_mobileLogo}>
          <Image src={Brandlogo} alt="brand logo" />
        </div>
        <h1
          className={`${styles.act_onboardheading} fs-26 fw-semibold act-textgradient--slide d-inline-block`}
        >
          Let’s get started
        </h1>
        <span
          className={`${styles.act_onboardtitle} fw-semibold d-block fs-32`}
        >
          I am a:
        </span>

        {/* radio options */}
        <div
          className={`${styles.act_radiogroup} act-custom-radio text-center flex-column`}
        >
          {onboardingOptions.map((option) => (
            <label
              className={`${styles.act_selectionlabel} act-radiolabel ${
                selectedOption === option.value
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
      </div>
    </div>
  )
}

export default OnboardingIndexPage
