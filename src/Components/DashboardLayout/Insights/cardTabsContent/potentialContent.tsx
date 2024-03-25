import React from 'react'
import HeadingComponent from '../../Common/Title'
import dynamic from 'next/dynamic'
import { Col, Container, Row } from 'react-bootstrap'
import Insights from '../insigts.module.scss'
import NavBarGroup from '../navbarGroup'
const BarChart = dynamic(() => import('../../../Common/BarGraph/BarChart'), {
  ssr: false,
})

const PotentialContent = ({ dashData }: any) => {
  console.log(dashData, 'Potential Comp')
  return (
    <div className="act-border-rec">
      <div className={`${Insights['act-mob-flexVr']} act-flexVr justify-content-lg-between mb-4 mb-md-0`}>
        <HeadingComponent title="Potential Career Earnings" subTitle={true} />
        <NavBarGroup />
      </div>
      <Container fluid>
        <Row className="my-md-4 py-lg-2">
          <Col className="mx-auto text-center" md={8} xl={7} xxl={6}>
            <div className={Insights['act-graph-container']}>
              <p className="fs-18 fw-semibold">
                Your estimated cumulative salary at the end of 10 years
              </p>
              <BarChart
                containerId="chart3"
                value={10}
                min={0}
                max={100}
                units={'%'}
              />
              <span className="act-chart-tagline">
                Based on data of public companies
              </span>
            </div>
          </Col>
        </Row>
      </Container>
    </div>
  )
}
export default PotentialContent
