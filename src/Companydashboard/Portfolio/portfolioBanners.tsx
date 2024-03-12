// PortfolioBanners.jsx
import React from 'react'
import Image from 'next/image'
import { useRouter } from 'next/router'
import Aquire_Img from '../../../public/images/portfolio/aquire_tal.png'
import Portfolio_Img from '../../../public/images/portfolio/portfolio.png'
import Coming_Img from '../../../public/images/portfolio/cmng_soon.png'

interface PortfolioBannersProps {
  onViewCompanyPortfolio: () => void
}

const PortData = [
  {
    icon: Aquire_Img,
    title: 'Start looking for talent',
    button: 'Acquire New Talent',
    action: '/companieslite/executive?modal=true', // Update with the actual path
  },
  {
    icon: Portfolio_Img,
    title: 'Your company portfolio is ready',
    button: 'View Company Portfolio',
    action: 'viewCompanyPortfolio',
  },
  {
    icon: Coming_Img,
    title: 'Company Dashboard',
    button: 'Coming Soon',
    action: '/path-to-coming-soon', // Update with the actual path
    disabled: true, // Set to true to disable the button
  },
]

const PortfolioBanners: React.FC<PortfolioBannersProps> = ({
  onViewCompanyPortfolio,
}) => {
  const router = useRouter()

  const handleButtonClick = (button: string, action: string, disabled: any) => {
    if (button === 'View Company Portfolio') {
      onViewCompanyPortfolio()
    } else if (!disabled) {
      router.push(action)
    }
  }

  return (
    <div>
      <div className="container d-flex justify-content-around">
        {PortData.map((item, index) => (
          <div
            key={index}
            className="d-flex justify-content-end flex-column"
            style={{ height: '70vh' }}
          >
            <div className="act-portfolio-grid">
              <Image
                src={item.icon}
                alt={item.title}
                width={300}
                height={190}
              />
            </div>
            <p className="d-flex justify-content-center fw-semibold fs-20 m-4">
              {item.title}
            </p>
            <div className="d-flex justify-content-center">
              <button
                type="button"
                className={`act-btn ${
                  item.button === 'Coming Soon'
                    ? 'act-btn-grey'
                    : 'act-btn-primary'
                }`}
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
    </div>
  )
}

export default PortfolioBanners
