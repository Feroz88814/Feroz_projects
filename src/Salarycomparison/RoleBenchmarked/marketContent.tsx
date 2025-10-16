import React, { useEffect } from 'react'
import Styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import dynamic from 'next/dynamic'
import { getSalaryComparisonById } from '../../pages/api/salaryComparison'
import { CommonContext } from '../../Components/Common/GlobalContext'
import { getUserTempToken } from '../../pages/api/onboarding'
import { useComparisonData } from '../../Salarycomparison/useComparison'

const AnimatedGaugeChart = dynamic(
  () => import('../../Salarycomparison/Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)

const MarketContent = ({ }: { download?: boolean }) => {
  const { userLoggedIn } = React.useContext(CommonContext)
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
    const fetchSalaryData = async () => {
      try {
        const comparisonId = localStorage.getItem('salaryCompId')
        let userTempId: string | null = null

        if (!userLoggedIn) {
          const tempToken = await getUserTempToken()
          userTempId = tempToken?.data?.data?.[0]?.user_temp_id || null
        }

        if (!comparisonId) return

        const response = await getSalaryComparisonById(
          comparisonId,
          userTempId,
          userLoggedIn,
        )
        const { current_salary, expected_salary } = response?.data || {}

        if (current_salary) {
          await fetchComparisonData(current_salary, expected_salary)
        }
      } catch (err) {
        console.error('Error fetching salary comparison:', err)
      }
    }

    fetchSalaryData()
  }, [fetchComparisonData, userLoggedIn])

  return (
    <>
      {/* Current Salary Data Section */}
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
              <AnimatedGaugeChart
                dataSet={baseSalary}
                containerId="annualchartdiv1"
                errorLabel={true}
              />
            </div>
          </div>

          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Cash Bonus
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              <AnimatedGaugeChart
                dataSet={cashBonus}
                containerId="annualCash"
                errorLabel={true}
              />
            </div>
          </div>

          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Value of Stock Grant
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              <AnimatedGaugeChart
                dataSet={stockGrant}
                containerId="annualStock"
                errorLabel={true}
              />
            </div>
          </div>

          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Total Salary
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              <AnimatedGaugeChart
                dataSet={totalSalary}
                containerId="annualTotal"
                errorLabel={true}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Targeted Salary Section */}
      <div id="targetedSalaryData" className={Styles.salarySection}>
        <h4 className="fs-24 fw-semibold mb-4">
          {userLoggedIn ? 'Expected Salary Data' : 'Targeted Salary'}
        </h4>
        <div className={Styles.chartsGrid}>
          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Base Salary
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              <AnimatedGaugeChart
                dataSet={expectedBase}
                containerId="targetanualBase"
                errorLabel={true}
              />
            </div>
          </div>

          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Cash Bonus
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              <AnimatedGaugeChart
                dataSet={expectedBonus}
                containerId="TargerannualCash"
                errorLabel={true}
              />
            </div>
          </div>

          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Value of Stock Grant
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              <AnimatedGaugeChart
                dataSet={expectedStock}
                containerId="TargetannualStock"
                errorLabel={true}
              />
            </div>
          </div>

          <div className={Styles.chartCard}>
            <div className={Styles.cardHeader}>
              <h5 className="text-center fs-18 fw-semibold">
                Annual Total Salary
              </h5>
            </div>
            <div className={Styles.chartContainer}>
              <AnimatedGaugeChart
                dataSet={expectedTotal}
                containerId="TargetannualTotal"
                errorLabel={true}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MarketContent