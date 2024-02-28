import React from 'react'
import Image from 'next/image'
import info from '../../../../../../public/images/info-circle.svg' 
import styles from "./SeeAll.module.scss"
import dynamic from 'next/dynamic'
const AnimatedGaugeChart = dynamic(() => import('../../../../Common/SpeedMeter/AnimatedGaugeChart'), {
    ssr: false,

  })

function SeeAllIndex() {

    const data = [
        {
            category: "Play",
            metrics: [
                { name: "Revenue Size", value: "$365B", dataSet: '100', containerId: "revenue size" },
                { name: "Employee Size", value: "5k",  containerId: "employee size"},
                { name: "Time In Role", value: "15 yrs", containerId: "time role"}
            ]
        },
        {
            category: "Performance",
            metrics: [
<<<<<<< Updated upstream
                { name: "Revenue Growth", value: "--", containerId: "revenue growth" },
                { name: "Profit Growth", value: "--", containerId: "profit growth" },
                { name: "Value Growth", value: "--", containerId: "value revenue" }
=======
                { name: "Revenue Growth", value: "--" , containerId: ""},
                { name: "Profit Growth", value: "--" , containerId: ""},
                { name: "Value Growth", value: "--", containerId: ""}
>>>>>>> Stashed changes
            ]
        },
        {
            category: "Pay",
            metrics: [
<<<<<<< Updated upstream
                { name: "PV Index", value: "45.5", containerId: "pv index" },
                { name: "PM Index", value: "25", containerId: "pm index" },
                { name: "MA Index", value: "87", containerId: "ma index" }
=======
                { name: "PV Index", value: "45.5", containerId: ""},
                { name: "PM Index", value: "25", containerId: ""},
                { name: "MA Index", value: "87",containerId: "" }
>>>>>>> Stashed changes
            ]
        }
    ];
  return (
    <div>
        <div className={`${styles.custom_grid}`}>
            {data.map((categoryData, index) => (
            <div className={`${styles.cols}`} key={index}>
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
                                <AnimatedGaugeChart containerId={metric.containerId}  />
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

export default SeeAllIndex