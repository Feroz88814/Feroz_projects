import React from 'react'
import styles from './MyTable.module.scss'
import Image from 'next/image'
import profile from '../../../../../public/images/dashboard/profile_icon.png'
const TableContent = (props: any) => {
  const { data } = props
  console.log(data)

  return (
    <>
      {/* First Instance */}
      <div className={`${styles['customBox']} m-4 w-auto `}>
        <div>
          <Image src={profile} alt="download icon" width={80} height={80} />
        </div>
        <div className={`${styles['column']} ${styles.rightBorder} p-3 px-4`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Years in Current Role
          </div>
          <p className="fw-semibold my-2">3 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>Years as CFO</div>
          <p className="fw-semibold my-2">6 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Total Work Experience
          </div>
          <p className="fw-semibold my-2">10 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Company’s Annual Revenue
          </div>
          <p className="fw-semibold my-2">$400Mn</p>
        </div>

        <div className="p-3">
          <div className={`${styles['textHeading']} fs-14`}>Employee Size</div>
          <p className="fw-semibold my-2">10,1000</p>
        </div>
        <div>
          <button
            type="submit"
            className="act-btn act-btn-primary fs-12  m-3 w-100"
            // onClick={handleNextStep}
          >
            Connect
          </button>
        </div>
      </div>
      {/* Second Instance */}
      <div className={`${styles['customBox']} m-4 w-auto `}>
        <div>
          <Image src={profile} alt="download icon" width={80} height={80} />
        </div>
        <div className={`${styles['column']} ${styles.rightBorder} p-3 px-4`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Years in Current Role
          </div>
          <p className="fw-semibold my-2">2 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>Years as CFO</div>
          <p className="fw-semibold my-2">4 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Total Work Experience
          </div>
          <p className="fw-semibold my-2">14 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Company’s Annual Revenue
          </div>
          <p className="fw-semibold my-2">$900MM</p>
        </div>

        <div className="p-3">
          <div className={`${styles['textHeading']} fs-14`}>Employee Size</div>
          <p className="fw-semibold my-2">120,000</p>
        </div>
        <div>
          <button
            type="submit"
            className="act-btn act-btn-primary fs-12  m-3 w-100"
            // onClick={handleNextStep}
          >
            Connect
          </button>
        </div>
      </div>
      {/* Third Instance */}
      <div className={`${styles['customBox']} m-4 w-auto `}>
        <div>
          <Image src={profile} alt="download icon" width={80} height={80} />
        </div>
        <div className={`${styles['column']} ${styles.rightBorder} p-3 px-4`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Years in Current Role
          </div>
          <p className="fw-semibold my-2">5 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>Years as CFO</div>
          <p className="fw-semibold my-2">8 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Total Work Experience
          </div>
          <p className="fw-semibold my-2">18 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Company’s Annual Revenue
          </div>
          <p className="fw-semibold my-2">$300Mn</p>
        </div>

        <div className="p-3">
          <div className={`${styles['textHeading']} fs-14`}>Employee Size</div>
          <p className="fw-semibold my-2">20,000</p>
        </div>
        <div>
          <button
            type="submit"
            className="act-btn act-btn-primary fs-12  m-3 w-100"
            // onClick={handleNextStep}
          >
            Connect
          </button>
        </div>
      </div>
      {/* Fourth Instance */}
      <div className={`${styles['customBox']} m-4 w-auto `}>
        <div>
          <Image src={profile} alt="download icon" width={80} height={80} />
        </div>
        <div className={`${styles['column']} ${styles.rightBorder} p-3 px-4`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Years in Current Role
          </div>
          <p className="fw-semibold my-2">7 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>Years as CFO</div>
          <p className="fw-semibold my-2">9 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Total Work Experience
          </div>
          <p className="fw-semibold my-2">16 Years</p>
        </div>

        <div className={`${styles['column']}  ${styles.rightBorder} p-3`}>
          <div className={`${styles['textHeading']} fs-14`}>
            Company’s Annual Revenue
          </div>
          <p className="fw-semibold my-2">$600Mn</p>
        </div>

        <div className="p-3">
          <div className={`${styles['textHeading']} fs-14`}>Employee Size</div>
          <p className="fw-semibold my-2">40,000</p>
        </div>
        <div>
          <button
            type="submit"
            className="act-btn act-btn-primary fs-12  m-3 w-100"
            // onClick={handleNextStep}
          >
            Connect
          </button>
        </div>
      </div>
    </>
  )
}

export default TableContent
