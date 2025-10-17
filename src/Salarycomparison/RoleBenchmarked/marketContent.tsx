import React, { useEffect } from 'react'
import Styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import dynamic from 'next/dynamic'
import { useComparisonData } from '../../Salarycomparison/useComparison'

const AnimatedGaugeChart = dynamic(
  () => import('../../Salarycomparison/Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)

interface MarketContentProps {
  download?: boolean
  salaryData: {
    current_salary?: any
    expected_salary?: any
  }
  dataLoading: boolean
}

const MarketContent = ({ salaryData, dataLoading }: MarketContentProps) => {
  const {
    baseSalary,
    cashBonus,
    stockGrant,
    totalSalary,
    expectedBase,
    expectedBonus,
    expectedStock,
    expectedTotal,
    fetchComparisonData,
  } = useComparisonData()

  useEffect(() => {
    if (salaryData?.current_salary) {
      fetchComparisonData(salaryData.current_salary, salaryData.expected_salary)
    }
  }, [salaryData, fetchComparisonData])

  if (dataLoading) {
    return null 
  }

  return (
    <>
      <div id="currentSalaryData" className={Styles.salarySection}>
        <h4 className="fs-24 fw-semibold mb-4">Current Salary Data</h4>
        <div className={Styles.chartsGrid}>
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Base Salary
              </h5>
            </div>
            <div className={Styles.chartContainer}>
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
          </div>

          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Cash Bonus
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              {cashBonus !== undefined && !isNaN(cashBonus) ? (
                <AnimatedGaugeChart
                  dataSet={cashBonus}
                  containerId="annualCash"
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

          {/* Stock Grant */}
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Value of Stock Grant
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              {stockGrant !== undefined && !isNaN(stockGrant) ? (
                <AnimatedGaugeChart
                  dataSet={stockGrant}
                  containerId="annualStock"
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

          {/* Total Salary */}
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Total Salary
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              {totalSalary !== undefined && !isNaN(totalSalary) ? (
                <AnimatedGaugeChart
                  dataSet={totalSalary}
                  containerId="annualTotal"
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
        </div>
      </div>

      {/* Targeted Salary Section */}
      <div id="targetedSalaryData" className={Styles.salarySection}>
        <h4 className="fs-24 fw-semibold mb-4">Targeted Salary</h4>
        <div className={Styles.chartsGrid}>
          {/* Expected Base Salary */}
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Base Salary
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              {expectedBase !== undefined && !isNaN(expectedBase) ? (
                <AnimatedGaugeChart
                  dataSet={expectedBase}
                  containerId="targetanualBase"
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

          {/* Expected Cash Bonus */}
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Cash Bonus
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              {expectedBonus !== undefined && !isNaN(expectedBonus) ? (
                <AnimatedGaugeChart
                  dataSet={expectedBonus}
                  containerId="TargerannualCash"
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

          {/* Expected Stock Grant */}
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Value of Stock Grant
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              {expectedStock !== undefined && !isNaN(expectedStock) ? (
                <AnimatedGaugeChart
                  dataSet={expectedStock}
                  containerId="TargetannualStock"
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

          {/* Expected Total Salary */}
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Total Salary
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              {expectedTotal !== undefined && !isNaN(expectedTotal) ? (
                <AnimatedGaugeChart
                  dataSet={expectedTotal}
                  containerId="TargetannualTotal"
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
        </div>
      </div>
    </>
  )
}

export default MarketContent