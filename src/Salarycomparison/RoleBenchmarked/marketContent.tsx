import React, { useEffect } from 'react'
import Insights from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import dynamic from 'next/dynamic'
import { getSalaryComparisonById } from '../../pages/api/salaryComparison'
import { CommonContext } from '../../Components/Common/GlobalContext'
import { getUserTempToken } from '../../pages/api/onboarding'
import { useComparisonData } from '../../Salarycomparison/useComparison'

const AnimatedGaugeChart = dynamic(
  () => import('../../Components/Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)

const MarketContent = ({ download }: { download?: boolean }) => {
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
  
  const [userType, setUserType] = React.useState<any>(null)
  React.useEffect(() => {
    const type = localStorage.getItem('pathName')
    setUserType(type || 'executives')
  }, [])
  return (
    <>
      {/* Current Salary Data Section */}
      <div id="currentSalaryData">
        <h4 className="fs-24 fw-semibold">Current Salary Data</h4>
        <div
          className={`${Insights['act-thumbnail-group']} ${Insights.tabs_css_alignment}`}
          style={{
            display: download ? 'grid' : 'undefined',
            marginBottom: download ? '2rem' : 'undefined',
          }}
        >
          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Base Salary
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={baseSalary}
                  containerId="annualchartdiv1"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>

          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Cash Bonus
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={cashBonus}
                  containerId="annualCash"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>

          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Value of Stock Grant
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={stockGrant}
                  containerId="annualStock"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>

          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Total Salary
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={totalSalary}
                  containerId="annualTotal"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Targeted Salary Section */}
      <div id="targetedSalaryData">
        <h4 className="fs-24 fw-semibold">
          {userLoggedIn  || userType === "executives" ? 'Expected Salary Data' : 'Targeted Salary'}
        </h4>
        <div
          className={`${Insights['act-thumbnail-group']} ${Insights.tabs_css_alignment}`}
          style={{
            display: download ? 'grid' : 'undefined',
            marginBottom: download ? '2rem' : 'undefined',
          }}
        >
          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Base Salary
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={expectedBase}
                  containerId="targetanualBase"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>

          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Cash Bonus
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={expectedBonus}
                  containerId="TargerannualCash"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>

          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Value of Stock Grant
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={expectedStock}
                  containerId="TargetannualStock"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>

          <div>
            <div className={`${Insights.roleAllCardHead}`}>
              <div className={`${Insights.roleAllCardHeadContent}`}>
                <h5 className="text-center fs-18 fw-semibold">
                  Annual Total Salary
                </h5>
              </div>
            </div>
            <div
              className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
            >
              <div className="act-flexVr" style={{ padding: '0 ! important' }}>
                <AnimatedGaugeChart
                  dataSet={expectedTotal}
                  containerId="TargetannualTotal"
                  errorLabel={true}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MarketContent
