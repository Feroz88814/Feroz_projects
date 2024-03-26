import React from 'react'
import styles from "./feedback.module.scss"
import colorWraper from "../../../../../public/images/jobs/colorWrapper.png"
import Image from 'next/image'
import yesIcon from "../../../../../public/images/jobs/yes.png"
import no from "../../../../../public/images/jobs/no.png"
import okay from "../../../../../public/images/jobs/ok.png"
import DashboardLayout from '../../DashboardLayout'

const Feedback = () => {

  // const [reason, setReason] = useState([])

  const acceptance = [
    {
      id: 1,
      item: "Salary",
    },
    {
      id: 2,
      item: "Job Content",
    },
    {
      id: 3,
      item: "Industry",
    },
    {
      id: 4,
      item: "Company",
    },
    {
      id: 5,
      item: "Potential team & leader",
    },
  ]

  const helping = [
    {
      id: 1,
      title: "Clarity of Information",
      comment : [
        {
          cid: 1,
          icon: yesIcon,
          answer: "Yes",
        },
        {
          cid: 2,
          icon: okay,
          answer: "Okay",
        },
        {
          cid: 3,
          icon: no,
          answer: "No",
        },
      ]
    },
    {
      id: 2,
      title: "Efficiency in matching",
      comment : [
        {
          cid: 4,
          icon: yesIcon,
          answer: "Yes",
        },
        {
          cid: 5,
          icon: okay,
          answer: "Okay",
        },
        {
          cid: 6,
          icon: no,
          answer: "No",
        },
      ]
    },
    {
      id: 3,
      title: "Responsiveness",
      comment : [
        {
          cid: 7,
          icon: yesIcon,
          answer: "Yes",
        },
        {
          cid: 8,
          icon: okay,
          answer: "Okay",
        },
        {
          cid: 9,
          icon: no,
          answer: "No",
        },
      ]
    },
  ]

  // console.log("")
  const selectAcceptanceReason = (param: any) => {
   console.log("param" , param)
  }

  return (
    <DashboardLayout> 
      <div className={`${styles['act-feedback-wraper']} act-bgradial`}>
        <div>
          <div className={styles.textContent}>
            <h2 className='fs-40'>Congratulations on your new job!</h2>
            <p className='fs-16'>Help us get better by giving us 2mins of your time!</p>
          </div>
          <div className={styles.wrapperColor}>
            <Image src={colorWraper} alt='' />
          </div>
        </div>
        <div className={`act-border-rec ${styles.rightForm}`}>
          <div>
            <h5 className='fs-20'>To help Actualized become better, please let us know why you accepted this job -</h5>
            <div className={styles.multiselect}>
            {acceptance.map((ele : any) => (
              <div className={styles.acceptance} onClick={(e) => selectAcceptanceReason(e)} key={ele.id}>
                <input type='checkbox' id={ele.id} name={ele.item} value={ele.item} /> 
                <label htmlFor={ele.id} className='fs-18'>{ele.item}</label>
              </div>
            ))}
            </div>
          </div>
          <div className={styles.comments}> 
            <h5 className='fs-20'>Was Actualized efficient in helping you with your search process?</h5>
            <div>
              {helping.map((item: any) => (
                <div className={styles.points} key={item.id}>
                <h6>{item.title}</h6>
                <div className='d-flex'>
                  {item.comment.map((ele: any) => (
                  <div key={ele.cid} className={styles.reaction} onClick={() => selectAcceptanceReason(ele.answer)}>
                    <Image src={ele.icon} alt="" />
                    <p>{ele.answer}</p>
                  </div>
                  ))}
                </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.comments}>
            <h5 className='fs-20'>Any other comment on Actualized?</h5>
            <textarea placeholder='I am very happy to connect with Actualized'/>
          </div>
          <div className={styles.comments}>
            <h5 className='fs-20'>Any comment on the company you engaged with?</h5>
            <textarea placeholder='I am very happy to connect with Actualized'/>
          </div>
          
          <div className={styles.comments}>
          <button className='act-btn act-btn-primary'>Submit</button>
          </div>
        </div>
    </div>
    </DashboardLayout>
    
  )
}
export default Feedback


