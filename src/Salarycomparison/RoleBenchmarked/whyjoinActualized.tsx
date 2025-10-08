import styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import {
  useRemoveBodyBorder,
  useWindowSize,
} from '../../Components/Common/Methods'
import { Col, Row } from 'react-bootstrap'
import Image from 'next/image'
import Laptop from '../../../public/images/SalaryComparison/laptop.svg'
import Vector from '../../../public/images/SalaryComparison/Vector.svg'
import Diagram from '../../../public/images/SalaryComparison/diagram.svg'
import Check from '../../../public/images/SalaryComparison/check-circle.svg'
const WhyjoinActualized = () => {
  useRemoveBodyBorder()
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  return (
    <div className={`${styles.comparisonHeading}`}>
      <div className="row pb-4 px-4 flex-column-reverse flex-md-row">
        <Col xs={12}>
          <div>
            <h4 className="fs-24 fw-semibold">Why join Actualized?</h4>
            <Row className={`${styles.whyActualized} py-5`}>
              <Col xs={12} md={4}>
                <div className="h-100 p-4 rounded-3 comparisonHeading comparisonHeading text-start">
                  <div
                    className="d-flex align-items-center justify-content-center mb-3 rounded-3 "
                    style={{
                      width: '50px',
                      height: '50px',
                      background: '#DEE3FB',
                    }}
                  >
                    
                    <Image
                      src={Laptop}
                      alt="Payment Successful"
                      width={20}
                      height={16}
                      className={styles.successIcon}
                    />
                  </div>
                  <h2 className="h5 mb-3 fw-semibold">
                    The modern way to hire
                  </h2>
                  <p className="mb-3 fs-16 text-muted text-black-50">
                    Access the full market for C-Suite talent, based on real
                    performance and price data.
                  </p> 
                  <ul className="list-unstyled fs-16 text-muted text-black-50">
                    <li className="mb-2 d-flex gap-2">
                      <Image
                        src={Check}
                        alt="Payment Successful"
                        width={20}
                        height={16}
                        className={styles.successIcon}
                      />
                      Comprehensive market analysis
                    </li>
                    <li className="mb-2 d-flex gap-2">
                      <Image
                        src={Check}
                        alt="Payment Successful"
                        width={20}
                        height={16}
                        className={styles.successIcon}
                      />
                      Data-driven talent decisions
                    </li>
                  </ul>
                </div>
              </Col>

              <Col xs={12} md={4}>
                <div className="h-100 p-4 rounded-3 comparisonHeading comparisonHeading text-start">
                  <div
                    className="d-flex align-items-center justify-content-center mb-3 rounded-3 "
                    style={{
                      width: '50px',
                      height: '50px',
                      background: '#DEE3FB',
                    }}
                  >
                    <Image
                      src={Diagram}
                      alt="Payment Successful"
                      width={20}
                      height={16}
                      className={styles.successIcon}
                    />
                  </div>
                  <h2 className="h5 mb-3  fw-semibold">
                    Create an 'Always-ready' <br/> Successor Bench
                  </h2>
                  <p className="mb-3 fs-16 text-muted text-black-50">
                    Identify and engage with future C-suite talent in the
                    market. Build your employer brand.
                  </p>
                  <ul className="list-unstyled fs-16 text-muted text-black-50">
                    <li className="mb-2 fs-16 d-flex gap-2">
                      <Image
                        src={Check}
                        alt="Payment Successful"
                        width={20}
                        height={16}
                        className={styles.successIcon}
                      />
                      Succession planning made easy
                    </li>
                    <li className="mb-2 fs-16 d-flex gap-2">
                      <Image
                        src={Check}
                        alt="Payment Successful"
                        width={20}
                        height={16}
                        className={styles.successIcon}
                      />{' '}
                      Talent pipeline development
                    </li>
                  </ul>
                </div>
              </Col>

              <Col xs={12} md={4}>
                <div className="h-100 p-4 rounded-3 comparisonHeading comparisonHeading text-start">
                  <div
                    className="d-flex align-items-center justify-content-center mb-3 rounded-3 "
                    style={{
                      width: '50px',
                      height: '50px',
                      background: '#DEE3FB',
                    }}
                  >
                    <Image
                      src={Vector}
                      alt="Payment Successful"
                      width={20}
                      height={16}
                      className={styles.successIcon}
                    />
                  </div>
                  <h2 className="h5 mb-3 fw-semibold">Company Growth</h2>
                  <p className="mb-3 fs-16 text-muted text-black-50">
                    Get insights and tools to accelerate your company.
                  </p>
                  <ul className="list-unstyled text-muted text-black-50">
                    <li className="mb-2 fs-16 d-flex gap-2">
                      <Image
                        src={Check}
                        alt="Payment Successful"
                        width={20}
                        height={16}
                        className={styles.successIcon}
                      />
                      Compensation benchmarking
                    </li>
                    <li className="mb-2 fs-16 d-flex gap-2">
                      <Image
                        src={Check}
                        alt="Payment Successful"
                        width={20}
                        height={16}
                        className={styles.successIcon}
                      />{' '}
                      Market intelligence
                    </li>
                  </ul>
                </div>
              </Col>
            </Row>
          </div>
        </Col>
      </div>
    </div>
  )
}

export default WhyjoinActualized
