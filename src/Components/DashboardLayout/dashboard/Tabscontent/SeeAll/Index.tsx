import React, { useEffect, useState } from 'react'
import Image from 'next/image'
import info from '../../../../../../public/images/info-circle.svg'
import styles from './SeeAll.module.scss'
import dynamic from 'next/dynamic'
import {
  currencyConverter,
  getRolesAverageValues,
  showToast,
} from '../../../../Common/Methods'
import {
  getEPSGrowthData,
  getGrossMarginValue,
  getMAIndex,
  getNoofEmployee,
  getPMIndex,
  getPVIndex,
  getRevenueComparisonData,
  getRevenueGrowthData,
} from '../../../../../pages/api/onboardingSec'
import { getLoggedInUser } from '../../../../../pages/api/dashboard'
import ToolTip from '../../../../Common/ToolTip'
const AnimatedGaugeChart = dynamic(
  () => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'),
  {
    ssr: false,
  },
)
const BarChart = dynamic(() => import('../../../../Common/BarGraph/BarChart'), {
  ssr: false,
})
const CustomBarChart = dynamic(
  () => import('../../../../Common/BarGraph/CustomBarChart'),
  {
    ssr: false,
  },
)

const SeeAllIndex = ({ dataset }: any) => {
  //Play
  const sizeOfRevenue: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'revenue' ||
      value?.answer_type === 'cLRevenue' ||
      value?.answer_type === 'Crevenue',
  )
  const revenue =
    sizeOfRevenue.length > 0
      ? '$' + currencyConverter(sizeOfRevenue[0]?.answer)
      : '-'
  const revenueVa = parseInt(sizeOfRevenue?.[0]?.answer)
  const sizeOfEmp: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'employees' ||
      value?.answer_type === 'cLEmployees' ||
      value?.answer_type === 'cEmployees',
  )
  const emp =
    sizeOfEmp.length > 0 ? currencyConverter(sizeOfEmp[0]?.answer) : '-'
  // const empChart = parseInt(sizeOfEmp?.[0]?.sec_data || 0)
  const timeOfRole: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'noofyears' ||
      value?.answer_type === 'cNoofyears' ||
      value?.answer_type === 'cLNoofyears',
  )
  const roleName: any = Object.values(dataset).find(
    (value: any) =>
      value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
  )

  const role =
    timeOfRole.length > 0
      ? currencyConverter(timeOfRole[0]?.answer) + ' yrs'
      : '-'
  //const roleChart = parseInt(timeOfRole?.[0]?.sec_data || 0)

  //Peformance
  // const companyPerformance: any = Object.values(dataset).filter(
  //   (value: any) => value?.answer_type === 'companyPerformance',
  // )
  // const revenue_growth =
  //   companyPerformance.length > 0
  //     ? companyPerformance[0]?.answer[0]?.revenue_growth + '%'
  //     : '-'
  const revenue_growth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'revenueGrowth',
  )
  const revenueValue =
    revenue_growth.length > 0 ? revenue_growth[0]?.answer + '%' : '-'

  const revenueGrowVal = revenue_growth[0]?.answer
  const revenueGrow =
    typeof revenueGrowVal === 'object' ? revenueGrowVal[0] : revenueGrowVal
  const [marGrow, setMarGrow] = useState<any>()
  const [valGrow, setValGrow] = useState()

  const gross_growth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'grossMargin',
  )
  useEffect(() => {
    getGrossMarginValue({
      industry: industry,
      grossMarginPercent:
        typeof gross_growth[0]?.answer === 'object'
          ? gross_growth[0]?.answer[0]
          : gross_growth[0]?.answer,
    })
      .then((res: any) => setMarGrow(res.data))
      .catch((err) => {
        !err.response ? showToast('Networ Error') : showToast(err.message)
      })
    getEPSGrowthData({
      industry,
      epsGrowthprct: getvalueGrowth[0]?.answer,
    })
      .then((res) => setValGrow(res.data))
      .catch((err) => {
        !err.response ? showToast('Networ Error') : showToast(err.message)
      })

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [companyType1, setCompanyType1] = useState<any>(false)

  const profit_growth = marGrow?.Yours ? Math.round(marGrow?.Yours) + '%' : '-'

  // const profitGrowthChart = parseInt(companyPerformance?.[0]?.sec_data?.Yours)
  const getvalueGrowth: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'epsGrowth',
  )
  const valueGrowth =
    getvalueGrowth.length > 0 ? getvalueGrowth[0]?.answer + '%' : ''

  //const valueGrowthChart = parseInt(getvalueGrowth?.[0]?.sec_data || 0)
  //console.log(revenue_growth, 'revenueGrowthChart')

  const getIndustry: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'userType' ||
      value?.answer_type === 'industry' ||
      value?.answer_type === 'cIndustry' ||
      value?.answer_type === 'cLIndustry',
  )
  const industryValue = getIndustry.slice(-1)?.[0]?.answer
  const industry =
    typeof industryValue === 'object' ? industryValue[0] : industryValue
  const grossMarginpre: any = Object.values(dataset).filter(
    (value: any) => value?.answer_type === 'grossMargin',
  )
  const grossMarginVal = grossMarginpre[0]?.answer
  const grossMargin =
    typeof grossMarginVal === 'object' ? grossMarginVal[0] : grossMarginVal

  const getrole: any = Object.values(dataset).filter(
    (value: any) =>
      value?.answer_type === 'cRole' || value?.answer_type === 'myManager',
  )
  const mystring =
    typeof getrole?.[0]?.answer === 'string'
      ? getrole?.[0]?.answer
      : getrole?.[0]?.answer?.[0]
  const getTitle = mystring?.match(/\((.*?)\)/)

  //Total Comp
  let total: number = 0
  const getValues: any = []
  const getArrayValues = [
    'annualbasesalary',
    'targetBonus',
    'annualvalueofstock',
    'valueofstockoptions',
  ]
  for (const key in dataset) {
    if (
      dataset.hasOwnProperty(key) &&
      getArrayValues.includes(dataset[key].answer_type)
    ) {
      getValues[dataset[key].answer_type] = dataset[key].answer
      //if (dataset[key].answer !== 'targetBonus') {
      total = total + Number(dataset[key].answer)
      // }
    }
  }
  const sumof =
    (getValues?.annualbasesalary ? getValues?.annualbasesalary : 0) +
    (getValues?.annualvalueofstock ? getValues?.annualvalueofstock : 0) +
    (getValues?.targetBonus ? getValues?.targetBonus : 0) +
    (getValues?.valueofstockoptions ? getValues?.valueofstockoptions : 0)
  const totalComp = Math.round(sumof)

  const [revChart, setRevChart] = useState(0)
  const [revGrow, setRevGrow] = useState(0)
  const [maIndex, setMaindex] = useState(0)
  const [pvIndex, setPvindex] = useState(0)
  const [pmIndex, setPmindex] = useState(0)
  const [empIndex, setEmpindex] = useState(0)
  useEffect(() => {
    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const userType = JSON.parse(loggedInuser).user_type
      if (JSON.parse(loggedInuser)?.company_type === 'Private') {
        setCompanyType1(true)
      }
      getRevenueComparisonData({
        industry: industry,
        revenue: Number(sizeOfRevenue[0]?.answer),
      })
        .then((res: any) => setRevChart(res.data))
        .catch((err) => {
          !err.response ? showToast('Networ Error') : showToast(err.message)
        })

      getRevenueGrowthData({
        industry: industry,
        revenueGrowthprct:
          typeof revenue_growth[0]?.answer === 'object'
            ? revenue_growth[0]?.answer[0]
            : revenue_growth[0]?.answer,
      })
        .then((res: any) => setRevGrow(res.data?.Yours))
        .catch((err) => {
          !err.response ? showToast('Networ Error') : showToast(err.message)
        })

      getMAIndex({
        industry: industry,
        revenue: revenueVa,
        designation: userType !== 'CEO' ? getTitle?.[1] : userType,
        revenueGrowthprct: revenueGrow || 0,
        total_comp: totalComp || 0,
      }).then((res: any) =>
        setMaindex(res?.data?.['dial at'] || res?.data?.['dail at'] || 0),
      )

      getPVIndex({
        industry: industry,
        revenue: revenueVa,
        designation: userType !== 'CEO' ? getTitle?.[1] : userType,
        revenueGrowthprct: revenueGrow || 0,
        GrossMarginPercent: grossMargin || 0,
        total_comp: totalComp || 0,
      }).then((res: any) =>
        setPvindex(res?.data?.['dial at'] || res?.data?.['dail at'] || 0),
      )

      getPMIndex({
        industry: industry,
        revenue: revenueVa,
        designation: userType !== 'CEO' ? getTitle?.[1] : userType,
        total_comp: totalComp || 0,
      }).then((res: any) =>
        setPmindex(parseFloat(res?.data?.Yours?.toFixed(2)) || 0),
      )
    }
    getNoofEmployee({
      industry_grp: industry,
      no_of_emp: sizeOfEmp[0]?.answer,
    }).then((res) => {
      const value = res?.data || 0
      const secRes = value.toString()?.replace(/[^0-9\.]+/g, '')
      const setChartVa =
        secRes < 25
          ? 25
          : secRes > 25 && secRes < 75
            ? 75
            : secRes > 75 && secRes <= 100
              ? 100
              : 0
      setEmpindex(setChartVa || 0)
    })
  }, [])
  const data = [
    {
      category: 'Play',
      metrics: [
        {
          name: 'Revenue Size',
          value: revenue,
          dataSet: revChart < 1 ? 0 : revChart,
          containerId: 'revenue_size',
          description:
            'Your company revenue, compared to companies in your sector.',
        },
        {
          name: 'Employee Size',
          value: emp,
          dataSet: empIndex,
          containerId: 'employeeSize',
          description:
            'Your company employees, compared to companies in your sector.',
        },
        {
          name: 'Time In Role',
          value: role,
          dataSet: {
            Yours: Number(timeOfRole[0]?.answer),
            Average: getRolesAverageValues(
              roleName?.answer || 'Chief Executive Officer (CEO)',
            ),
          },
          containerId: 'timeRole',
          description:
            'Your time in role compared to your peers in companies similar to yours in revenue.',
        },
      ],
    },
    {
      category: 'Performance',
      metrics: [
        {
          name: 'Revenue Growth',
          value: revenueValue,
          dataSet: revGrow < 1 ? 0 : revGrow,
          containerId: 'revenueGrowth',
          description: `Your company's revenue growth, compared to peers in the industry group.`,
        },
        {
          name: 'Profit',
          value: profit_growth,
          dataSet: marGrow,
          containerId: 'profitGrowth',
          bar_chart: true,
          description: `Your company's profit, compared to peers in the industry group.`,
        },
        {
          name: 'Value Growth',
          value: valueGrowth,
          dataSet: valGrow,
          containerId: 'valueRevenue',
          bar_chart: true,
          description: `Your company's EPS growth, compared to peers in the industry group.`,
        },
      ],
    },
    {
      category: 'Pay',
      metrics: [
        {
          name: 'PV Index',
          value: `${pvIndex}`,
          dataSet: pvIndex,
          containerId: 'pvIndex',
          description: 'Your pay matched with performance in your sector.',
        },
        {
          name: 'MP Index',
          value: `${pmIndex}`,
          dataSet: pmIndex,
          containerId: 'pmIndex',
          description: `Your pay matched with companies similar in size to your company.`,
        },
        {
          name: 'MA Index',
          value: `${maIndex}`,
          dataSet: maIndex,
          containerId: 'maIndex',
          description: `Your Market Attractiveness based on pay, 
          performance and size of your current role..`,
        },
      ],
    },
  ]

  return (
    <div>
      <div className={`${styles.custom_grid}`}>
        {data.map((categoryData, index) => (
          <div
            className={`${styles.cols}`}
            key={index}
            id={categoryData.category + 'download'}
          >
            <div className={`${styles.seeAllCard}`}>
              <div className={`${styles.seeAllCardHead}`}>
                <div className={`${styles.seeAllCardHeadContent}`}>
                  <h4 className="txt-primary">{categoryData.category}</h4>
                </div>
              </div>
              <div className={`${styles.seeAllCardBody}`}>
                {categoryData.metrics.map((metric: any, metricIndex) =>
                  companyType1 && metric.name === 'Value Growth' ? (
                    <div key={metricIndex}> </div>
                  ) : (
                    <div key={metricIndex} className={`${styles.graph_card}`}>
                      <div
                        className={`${styles.graph_head} d-flex justify-content-between`}
                      >
                        <h6 className="fs-20 fw-semibold d-flex align-items-center gap-2">
                          {metric.name}
                          <span>
                            <ToolTip title={metric.description}>
                              <Image
                                // onClick={() =>
                                //   showToast(metric.description, 'success')
                                // }
                                className={`${styles.info_circle}`}
                                src={info}
                                alt=""
                              />
                            </ToolTip>
                          </span>
                        </h6>
                        <h6 className="fs-24 txt-blue-50 fw-semibold">
                          {metric.value}
                        </h6>
                      </div>
                      <div
                        className={`${styles['act-barchart-wrap']} ${
                          (metric.dataSet > 0 ||
                            categoryData.category === 'Pay') &&
                          'act-panelcard-highlight'
                        } `}
                      >
                        {metric.containerId === 'timeRole' ? (
                          <CustomBarChart
                            containerId={metric.containerId}
                            value={metric.dataSet}
                            units="Yrs"
                            max={20}
                            min={0}
                          />
                        ) : metric?.bar_chart ? (
                          <BarChart
                            errorLabel={true}
                            value={metric.dataSet}
                            containerId={metric.containerId}
                            units="%"
                            max={100}
                            min={metric.containerId == 'profitGrowth' ? 0 : -20}
                          />
                        ) : metric.dataSet !== undefined &&
                          !isNaN(metric.dataSet) ? (
                          <AnimatedGaugeChart
                            errorLabel={true}
                            dataSet={metric.dataSet}
                            containerId={metric.containerId}
                            min={
                              metric.name === 'MA Index' ||
                              metric.name === 'PV Index'
                                ? metric.dataSet === 0
                                  ? 0
                                  : 0.5
                                : 0
                            }
                            max={
                              metric.name === 'MA Index' ||
                              metric.name === 'PV Index'
                                ? 1.5
                                : 100
                            }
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
                  ),
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SeeAllIndex
