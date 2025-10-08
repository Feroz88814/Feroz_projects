import React, { useEffect, useState } from 'react'
import Insights from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import dynamic from 'next/dynamic'
import {
  getAnnualStockGrantComparisonData,
  getExecutiveBonusComparisonData,
  getExecutiveSalaryComparisonData,
} from '../../pages/api/onboardingSec'
import { getLoggedInUser } from '../../pages/api/dashboard'
//import { calculatePercentages } from '../../../Common/Methods'
// const BarChart = dynamic(() => import('../../../Common/BarGraph/BarChart'), {
//   ssr: false,
// })
const AnimatedGaugeChart = dynamic(
  () => import('../../Components/Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)

const MarketContent = ({ dashData }: any) => {
  const [baseSalary, setBaseSalary] = useState<any>()
  const [targetBonus, setTargetbouns] = useState<any>()
  const [annualStock, setAnnualstock] = useState<any>()
  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userType = JSON.parse(loggedInuser).user_type
      const getrole: any = Object.values(dashData).filter(
        (value: any) =>
          value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
      )
      const mystring =
        typeof getrole?.[0]?.answer === 'string'
          ? getrole?.[0]?.answer
          : getrole?.[0]?.answer?.[0]
      const getTitle = mystring?.match(/\((.*?)\)/)

      const getIndustry: any = Object.values(dashData).filter(
        (value: any) =>
          value?.answer_type === 'userType' ||
          value?.answer_type === 'industry' ||
          value?.answer_type === 'cIndustry' ||
          value?.answer_type === 'cLIndustry',
      )
      const industryValue = getIndustry?.[0]?.answer
      const annualbasesalary: any =
        dashData &&
        Object.values(dashData).filter(
          (value: any) => value?.answer_type === 'annualbasesalary',
        )
      const salValue = annualbasesalary?.[0]?.answer
      const getRevenue: any = Object.values(dashData).filter(
        (value: any) =>
          value?.answer_type === 'revenue' ||
          value?.answer_type === 'cLRevenue' ||
          value?.answer_type === 'Crevenue',
      )
      const revenueValue = getRevenue?.[0]?.answer
      const reqBody = {
        industry:
          typeof industryValue === 'object' ? industryValue[0] : industryValue,
        revenue:
          typeof revenueValue === 'object' ? revenueValue[0] : revenueValue,
        designation: userType != 'CEO' ? getTitle?.[1] : userType,
        salary: typeof salValue === 'object' ? salValue[0] : salValue,
      }
      getExecutiveSalaryComparisonData(reqBody)
        .then((res: any) => {
          setBaseSalary(res.data?.Yours || 0)
        })
        .catch((err: any) => console.log(err))

      const getTargetbonus: any = Object.values(dashData).filter((itm: any) => {
        if (itm.answer_type === 'targetBonus') {
          return itm
        }
      })
      const cashBonus = getTargetbonus?.[0]?.answer
      // const cashBonus = calculatePercentages(
      //   typeof salValue === 'object' ? salValue?.[0] : salValue,
      //   typeof getTargetbonus === 'object' ? getPrc?.[0] : getPrc,
      // )
      const reqBodyCash = {
        ...reqBody,
        CashBonusVal: Math.round(cashBonus) || 0,
      }
      getExecutiveBonusComparisonData(reqBodyCash)
        .then((res: any) => {
          // const salChart = {
          //   median: 40,
          //   Yours: res.data?.Yours || 0,
          //   '90th_Percentile': 90,
          // }
          setTargetbouns(res.data?.Yours || 0)
        })
        .catch((error: any) => {
          console.log('error', error)
        })

      const getValueofStock: any = Object.values(dashData).filter(
        (value: any) => value?.answer_type === 'annualvalueofstock',
      )
      const stockValue = getValueofStock?.[0]?.answer

      const reqBodyStock = {
        ...reqBody,
        AnnualStockGrandVal:
          typeof stockValue === 'object' ? stockValue[0] : stockValue,
      }
      getAnnualStockGrantComparisonData(reqBodyStock)
        .then((res: any) => {
          setAnnualstock(res.data?.Yours || 0)
        })
        .catch((error: any) => {
          console.log('error', error, targetBonus)
        })
    }
  }, [dashData])
  return (
    <>
      <div
        className={`${Insights['act-thumbnail-group']} ${Insights.tabs_css_alignment}`}
      >
        <div className={`act-border-rec ${Insights['act-heading-tab']}`}>
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">
              Annual Base Salary
            </h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div className="act-flexVr" style={{ padding: '0 ! important' }}>
              {baseSalary !== undefined && !isNaN(baseSalary) ? (
                <AnimatedGaugeChart
                  dataSet={baseSalary}
                  containerId="annualchartdiv1"
                  errorLabel={true}
                />
              ) : (
                <h3
                  style={{ padding: '3rem 0' }}
                  className="act-textgradient--slide"
                >
                  Loading...
                </h3>
              )}
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>

        <div className="act-border-rec">
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">Annual Cash Bonus</h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div>
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                {targetBonus !== undefined && !isNaN(targetBonus) ? (
                  <AnimatedGaugeChart
                    dataSet={targetBonus}
                    containerId={'annualcash'}
                    errorLabel={true}
                  />
                ) : (
                  <h3
                    style={{ padding: '3rem 0' }}
                    className="act-textgradient--slide"
                  >
                    Loading...
                  </h3>
                )}
              </div>
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>
        <div className="act-border-rec">
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">
              Annual Value of Stock Grant
            </h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div className="act-flexVr" style={{ padding: '0 ! important' }}>
              {annualStock !== undefined && !isNaN(annualStock) ? (
                <AnimatedGaugeChart
                  dataSet={annualStock}
                  containerId={'stockchartdiv3'}
                  errorLabel={true}
                />
              ) : (
                <h3
                  style={{ padding: '3rem 0' }}
                  className="act-textgradient--slide"
                >
                  Loading...
                </h3>
              )}
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>
        <div className="act-border-rec">
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">
              Annual Total Salary
            </h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div className="act-flexVr" style={{ padding: '0 ! important' }}>
              {annualStock !== undefined && !isNaN(annualStock) ? (
                <AnimatedGaugeChart
                  dataSet={annualStock}
                  containerId={'stockchartdiv3'}
                  errorLabel={true}
                />
              ) : (
                <h3
                  style={{ padding: '3rem 0' }}
                  className="act-textgradient--slide"
                >
                  Loading...
                </h3>
              )}
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>
      </div>
      <div
        className={`${Insights['act-thumbnail-group']} ${Insights.tabs_css_alignment}`}
      >
        <div className="act-border-rec">
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">
              Annual Base Salary
            </h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div className="act-flexVr" style={{ padding: '0 ! important' }}>
              {baseSalary !== undefined && !isNaN(baseSalary) ? (
                <AnimatedGaugeChart
                  dataSet={baseSalary}
                  containerId="annualchartdiv1"
                  errorLabel={true}
                />
              ) : (
                <h3
                  style={{ padding: '3rem 0' }}
                  className="act-textgradient--slide"
                >
                  Loading...
                </h3>
              )}
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>

        <div className="act-border-rec">
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">Annual Cash Bonus</h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div>
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                {targetBonus !== undefined && !isNaN(targetBonus) ? (
                  <AnimatedGaugeChart
                    dataSet={targetBonus}
                    containerId={'annualcash'}
                    errorLabel={true}
                  />
                ) : (
                  <h3
                    style={{ padding: '3rem 0' }}
                    className="act-textgradient--slide"
                  >
                    Loading...
                  </h3>
                )}
              </div>
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>
        <div className="act-border-rec">
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">
              Annual Value of Stock Grant
            </h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div className="act-flexVr" style={{ padding: '0 ! important' }}>
              {annualStock !== undefined && !isNaN(annualStock) ? (
                <AnimatedGaugeChart
                  dataSet={annualStock}
                  containerId={'stockchartdiv3'}
                  errorLabel={true}
                />
              ) : (
                <h3
                  style={{ padding: '3rem 0' }}
                  className="act-textgradient--slide"
                >
                  Loading...
                </h3>
              )}
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>
        <div className="act-border-rec">
          <div className={`${Insights['act-market-title']}`}>
            <h5 className="text-center fs-18 fw-semibold">
              Annual Total Salary
            </h5>
          </div>
          <div
            className={`${Insights['act-graph-container']} text-center act-panelcard-highlight`}
          >
            <div className="act-flexVr" style={{ padding: '0 ! important' }}>
              {annualStock !== undefined && !isNaN(annualStock) ? (
                <AnimatedGaugeChart
                  dataSet={annualStock}
                  containerId={'stockchartdiv3'}
                  errorLabel={true}
                />
              ) : (
                <h3
                  style={{ padding: '3rem 0' }}
                  className="act-textgradient--slide"
                >
                  Loading...
                </h3>
              )}
            </div>
            <span className="act-chart-tagline">
              Based on data of public companies
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
export default MarketContent
