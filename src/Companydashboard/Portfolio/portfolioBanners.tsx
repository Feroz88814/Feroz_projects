// PortfolioBanners.jsx
import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import Aquire_Img from '../../../public/images/portfolio/aquire_tal.png'
import Portfolio_Img from '../../../public/images/portfolio/portfolio.png'
import salary_Img from '../../../public/images/portfolio/salary_comp.png'
// import Coming_Img from '../../../public/images/portfolio/cmng_soon.png'
import styles from './portfolio.module.scss'
// interface PortfolioBannersProps {
//   newSearchPage: () => void
// }

const PortData = [
  {
    icon: Aquire_Img,
    title: 'Start looking for talent',
    button: 'Acquire New Talent',
    action: '/companieslite/executive?modal=true',
  },
  {
    icon: Portfolio_Img,
    title: 'Your company profile is ready',
    button: 'View Company Profile',
    action: '/companieslite/portfolio',
  },
  {
    icon: salary_Img,
    title: 'Benchmark C-Suite Salaries',
    button: 'View Comparison',
    action: '/companieslite/salarycomparison', 
    disabled: false, 
  },
]

const PortfolioBanners = () => {
  const router = useRouter()

  const handleButtonClick = (button: string, action: string, disabled: any) => {
    if (button === 'Acquire New Talent') {
      router.push(`/companieslite/currentsearch`)
    } else if (!disabled) {
      router.push(action)
    }
  }

  return (
    <div
      className={`container d-flex flex-wrap justify-content-around ${styles.acquire_cards}`}
    >
      {PortData.map((item, index) => (
        <div
          key={index}
          className="d-flex justify-content-end flex-column"
        // style={{ height: '40vh' }}
        >
          <div className="act-portfolio-grid">
            <Image src={item.icon} alt={item.title} width={300} height={190} />
          </div>
          <p className="d-flex justify-content-center fw-semibold fs-20 m-4">
            {item.title}
          </p>
          <div className="d-flex justify-content-center">
            <button
              type="button"
              className={`act-btn ${item.button === 'Coming Soon'
                  ? 'act-btn-grey'
                  : 'act-btn-primary'
                } w-100`}
              disabled={item.disabled}
              onClick={() =>
                handleButtonClick(item.button, item.action, item.disabled)
              }
            >
              {item.button}
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PortfolioBanners
