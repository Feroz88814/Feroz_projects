import styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import {
  useRemoveBodyBorder,
} from '../../Components/Common/Methods'
import { Col, Row } from 'react-bootstrap'
import Image from 'next/image'
import Laptop from '../../../public/images/SalaryComparison/laptop.svg'
import Vector from '../../../public/images/SalaryComparison/Vector.svg'
import Diagram from '../../../public/images/SalaryComparison/diagram.svg'
import Check from '../../../public/images/SalaryComparison/check-circle.svg'
import Tick from '../../../public/images/SalaryComparison/check-1.svg'
import medal from '../../../public/images/SalaryComparison/title-medal.svg'
import Frame from '../../../public/images/SalaryComparison/Frame.svg'
import React from 'react'

const WhyjoinActualized = () => {
  useRemoveBodyBorder()

  const [userType, setUserType] = React.useState<any>(null)
  React.useEffect(() => {
    const type = localStorage.getItem('pathName')
    setUserType(type || 'executives')
  }, [])

  // Content based on userType
  const getContentForUserType = () => {
    if (userType === 'companies') {
      return {
        title: "Why join Actualized?",
        cards: [
          {
            icon: Laptop,
            title: "The modern way to hire",
            description: "Access the full market for C-Suite talent, based on real performance and price data.",
            features: [
              "Comprehensive market analysis",
              "Data-driven talent decisions"
            ]
          },
          {
            icon: Diagram,
            title: "Create an Always-ready Successor Bench",
            description: "Identify and engage with future C-suite talent in the market. Build your employer brand.",
            features: [
              "Succession planning made easy",
              "Talent pipeline development"
            ]
          },
          {
            icon: Vector,
            title: "Company Growth",
            description: "Get insights and tools to accelerate your company.",
            features: [
              "Compensation benchmarking",
              "Market intelligence"
            ]
          }
        ]
      }
    } else {
      // executives userType
      return {
        title: "Why join Actualized?",
        cards: [
          {
            icon: Tick, // Using medal icon for Discover Opportunities
            title: "Discover Opportunities",
            description: "Actualized works for you. Explore the market in a modern way.",
            features: [
              "Real-time market data",
              "Personalized opportunities"
            ]
          },
          {
            icon: medal, // Using Frame icon for Benchmark Yourself
            title: "Benchmark Yourself",
            description: "Compare your role, performance and pay with the market:",
            features: [
              "Industry-specific comparisons",
              "Salary insights by region"
            ]
          },
          {
            icon: Frame, // Using Tick icon for Career Advancement
            title: "Career Advancement",
            description: "Get insights and tools to accelerate your career growth.",
            features: [
              "Skill gap analysis",
              "Personalized career path"
            ]
          }
        ]
      }
    }
  }

  const content = getContentForUserType()

  return (
    <div className={`${styles.comparisonHeading}`}>
      <div className="row pb-4 px-4 flex-column-reverse flex-md-row">
        <Col xs={12}>
          <div>
            <h4 className="fs-24 fw-semibold">{content.title}</h4>
            <Row className={`${styles.whyActualized} py-5`}>
              {content.cards.map((card, index) => (
                <Col key={index} xs={12} md={4}>
                  <div className="h-100 p-4 rounded-3 comparisonHeading comparisonHeading text-start">
                    <div
                      className="d-flex align-items-center justify-content-center mb-3 rounded-3"
                      style={{
                        width: '50px',
                        height: '50px',
                        background: '#DEE3FB',
                      }}
                    >
                      <Image
                        src={card.icon}
                        alt={card.title}
                        width={20}
                        height={16}
                        className={styles.successIcon}
                      />
                    </div>
                    <h2 className="h5 mb-3 fw-semibold">
                      {card.title}
                    </h2>
                    <p className="mb-3 fs-16 text-muted text-black-50">
                      {card.description}
                    </p>
                    <ul className="list-unstyled fs-16 text-muted text-black-50">
                      {card.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="mb-2 d-flex gap-2">
                          <Image
                            src={Check}
                            alt="Check"
                            width={20}
                            height={16}
                            className={styles.successIcon}
                          />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Col>
              ))}
            </Row>
          </div>
        </Col>
      </div>
    </div>
  )
}

export default WhyjoinActualized