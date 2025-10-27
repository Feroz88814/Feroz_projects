import React, { useEffect, useState, useContext } from 'react'
import Insights from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import dynamic from 'next/dynamic'
import { CommonContext } from '../../Components/Common/GlobalContext'
import { useComparisonData } from '../../Salarycomparison/useComparison'

const AnimatedGaugeChart = dynamic(
  () => import('../../Salarycomparison/Common/SpeedMeter/AnimatedGaugeChart'),
  { ssr: false },
)

interface MarketContentProps {
  download?: boolean
  salaryData?: {
    current_salary?: any
    expected_salary?: any
  }
  dataLoading?: boolean
}

const MarketContent: React.FC<MarketContentProps> = ({
  download,
  salaryData,
  dataLoading,
}) => {
  const { userLoggedIn } = useContext(CommonContext)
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

  const [userType, setUserType] = useState<string>('executives')
  const [containerWidth, setContainerWidth] = useState<number>(0)

  // Measure container width for responsive behavior
  useEffect(() => {
    const updateContainerWidth = () => {
      const container = document.getElementById('currentSalaryData')
      if (container) {
        setContainerWidth(container.offsetWidth)
      }
    }

    updateContainerWidth()
    window.addEventListener('resize', updateContainerWidth)

    // Use ResizeObserver for better performance
    const container = document.getElementById('currentSalaryData')
    if (container && 'ResizeObserver' in window) {
      const resizeObserver = new ResizeObserver(updateContainerWidth)
      resizeObserver.observe(container)
      return () => resizeObserver.disconnect()
    }

    return () => window.removeEventListener('resize', updateContainerWidth)
  }, [])

  // Fetch data when salaryData is passed from parent
  useEffect(() => {
    if (!salaryData || dataLoading) return
    const { current_salary, expected_salary } = salaryData
    if (current_salary || expected_salary) {
      fetchComparisonData(current_salary, expected_salary)
    }
  }, [salaryData, dataLoading, fetchComparisonData])

  // Get user type from localStorage
  useEffect(() => {
    const type = localStorage.getItem('pathName')
    setUserType(type || 'executives')
  }, [])

  // Get responsive grid class based on container width
  const getGridClass = () => {
    if (containerWidth < 640) return 'act-grid-1'
    if (containerWidth < 992) return 'act-grid-2'
    if (containerWidth < 1200) return 'act-grid-3'
    return 'act-grid-4'
  }

  // Common render logic for each chart card
  const renderChart = (dataSet: any, id: string) => {
    const isReady =
      dataSet !== undefined &&
      dataSet !== null &&
      !isNaN(dataSet) &&
      (typeof dataSet === 'number' || Object.keys(dataSet).length > 0)

    if (dataLoading || !isReady) {
      return (
        <h3
          style={{ padding: '3rem 0' }}
          className="act-textgradient--slide text-center"
        >
          Loading...
        </h3>
      )
    }

    return (
      <AnimatedGaugeChart
        dataSet={dataSet}
        containerId={id}
        errorLabel={true}
      />
    )
  }

  const renderCard = (title: string, dataSet: any, id: string) => (
    <div className={Insights.chartCard} style={{ minWidth: 0 }}>
      <div className={Insights.roleAllCardHead}>
        <div className={Insights.roleAllCardHeadContent}>
          <h5 className="text-center fs-16 fw-semibold">{title}</h5>
        </div>
      </div>
      <div
        className={`${Insights['act-graph-container']} text-center act-panelcard-highlight ${Insights.roleAllCardBody}`}
        style={{ minWidth: 0 }}
      >
        <div
          className="act-flexVr"
          style={{ padding: '0 !important', minWidth: 0 }}
        >
          {renderChart(dataSet, id)}
        </div>
      </div>
    </div>
  )

  return (
    <>
      {/* Current Salary Data Section */}
      <div id="currentSalaryData">
        <h4 className="fs-24 fw-semibold">Current Salary Data</h4>
        <div
          className={`${Insights['act-thumbnail-group']} ${
            Insights.tabs_css_alignment
          } ${Insights['act-responsive-grid']} ${Insights[getGridClass()]}`}
          style={{
            display: download ? 'grid' : undefined,
            marginBottom: download ? '2rem' : undefined,
          }}
        >
          {renderCard('Annual Base Salary', baseSalary, 'annualchartdiv1')}
          {renderCard('Annual Cash Bonus', cashBonus, 'annualCash')}
          {renderCard('Annual Value of Stock Grant', stockGrant, 'annualStock')}
          {renderCard('Annual Total Salary', totalSalary, 'annualTotal')}
        </div>
      </div>

      {/* Expected / Target Salary Section */}
      <div id="targetedSalaryData">
        <h4 className="fs-24 fw-semibold">
          {userLoggedIn || userType === 'executives'
            ? 'Expected Salary Data'
            : 'Targeted Salary'}
        </h4>
        <div
          className={`${Insights['act-thumbnail-group']} ${
            Insights.tabs_css_alignment
          } ${Insights['act-responsive-grid']} ${Insights[getGridClass()]}`}
          style={{
            display: download ? 'grid' : undefined,
            marginBottom: download ? '2rem' : undefined,
          }}
        >
          {renderCard('Annual Base Salary', expectedBase, 'targetanualBase')}
          {renderCard('Annual Cash Bonus', expectedBonus, 'targetAnnualCash')}
          {renderCard(
            'Annual Value of Stock Grant',
            expectedStock,
            'targetAnnualStock',
          )}
          {renderCard(
            'Annual Total Salary',
            expectedTotal,
            'targetAnnualTotal',
          )}
        </div>
      </div>
    </>
  )
}

export default MarketContent
