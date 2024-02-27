import React from 'react'
import Image from 'next/image'
import info from '../../../../../../public/images/info-circle.svg' 
import styles from "./SeeAll.module.scss"
import dynamic from 'next/dynamic'
// import BarChart from '../../../../Common/BarGraph/BarChart';
// import AnimatedGaugeChart from '../../../../Common/SpeedMeter/AnimatedGaugeChart';
const AnimatedGaugeChart = dynamic(() => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'), {
    ssr: false,
    loading: () => <h1 className="act-textgradient--slide">Loading...</h1>,
  })


function index() {

    const data = [
        {
            category: "Play",
            metrics: [
                { name: "Revenue Size", value: "$365B" },
                { name: "Employee Size", value: "5k" },
                { name: "Time In Role", value: "15 yrs" }
            ]
        },
        {
            category: "Performance",
            metrics: [
                { name: "Revenue Growth", value: "--" },
                { name: "Profit Growth", value: "--" },
                { name: "Value Growth", value: "--" }
            ]
        },
        {
            category: "Pay",
            metrics: [
                { name: "PV Index", value: "45.5" },
                { name: "PM Index", value: "25" },
                { name: "MA Index", value: "87" }
            ]
        }
    ];
  return (
    <div>
        <div className={`${styles.custom_grid}`}>
            {data.map((categoryData, index) => (
            <div key={index}>
                <div className={`${styles.seeAllCard}`}>
                    <div className={`${styles.seeAllCardHead}`}>
                        <div className={`${styles.seeAllCardHeadContent}`}>
                            <h4 className='txt-primary'>{categoryData.category}</h4>
                        </div>
                    </div>
                    <div className={`${styles.seeAllCardBody}`}>
                    {categoryData.metrics.map((metric, metricIndex) => (
                        <div key={metricIndex} className={`${styles.graph_card}`}>
                            <div className={`${styles.graph_head} d-flex justify-content-between`}>
                                <h6 className='fs-20 fw-semibold'>{metric.name} <span><Image className={`${styles.info_circle}`} src={info} alt="" /></span></h6>
                                <h6 className='fs-24 txt-blue-50 fw-semibold'>{metric.value}</h6>
                            </div>
                            <div className={styles['act-barchart-wrap']}>
                                {/* <BarChart value={20} min={0} max={50} /> */}
                                <AnimatedGaugeChart />
                            </div>
                        </div>
                    ))}
                    </div>
                </div>
            </div>
            ))}
        </div>
    </div>
  )
}

export default index