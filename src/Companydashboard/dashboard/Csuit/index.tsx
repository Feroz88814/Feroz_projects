import React, { useState } from 'react'
// import DashboardLayout from '../..'
import { useRouter } from 'next/router'
import HeadingComponent from '../../Common/Title'
import TableHeading from '../../Common/tableheading'
import styles from '../../../Companydashboard/dashboard/dashboard.module.scss'
import ProgressBar from '../../Common/ProgressBar'
import USAMapChart from '../../../Components/Common/MapChart'
import Datafetch from '../../../Onboarding/DataFetching'
import PageContent from './Pagecontent/pagecontent'
import PageContent2 from './Pagecontent/pagecontent2'
import PageContent3 from './Pagecontent/pagecontent3'
import { Col } from 'react-bootstrap'
// import * as Yup from 'yup'
import BackIcon from '../../../Components/Common/BackIcon'
import { companyCreateSearch } from '../../../pages/api/companiesLite'
import dynamic from 'next/dynamic'
import TableContent1 from './Pagecontent/tableContent1'
import { getConnectData } from '../../../pages/api/dashboard'

const initialValues = {
  1: '',
  2: '',
  3: '',
}
const DashboardLayout = dynamic(
  () => {
    return import('../..')
  },
  { ssr: false },
)
const Executive = () => {
  const router = useRouter()
  const [userData, setUserData] = React.useState<any>([])
  const totalSteps = 4
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<any>(initialValues)
  const handleNextStep = () => {
    if (currentStep < totalSteps) {
      if (currentStep == 3) {
        companyCreateSearch({
          ...formData,
          type: router?.query?.exe?.includes('CSuiteLeader')
            ? 'c-suite-executive'
            : 'c-suite-successor',
        })
          .then((res) => {
            if (res?.success) {
              getConnectData(res?.data?._id).then((res: any) => {
                setUserData(res?.data)
              })
            }
          })
          .catch((err) => console.log(err))
      }
      setCurrentStep(currentStep + 1)
    }
  }

  const stepLabels = ['Role', 'Target Companies', 'Role Information']
  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setFormData({ ...formData, [currentStep]: '' })
    } else {
      router.push('/companieslite/executive')
    }
  }
  console.log('ani;', userData)
  const handleViewSearch = () => {
    router.push(`/companieslite/currentsearch`)
  }
  const { data } = Datafetch('c-level-leader')

  const handleFormData = (val: any) => {
    console.log(val)
    setFormData({ ...formData, [currentStep]: val })
  }
  const [filterData, setFilterData] = useState<any>([])
  console.log('formdata', currentStep, formData[currentStep], formData)
  const handleFilterChange = (filteredData: any) => {
    setFilterData(filteredData)
  }
  return (
    <div>
      <DashboardLayout>
        <div
          className={
            currentStep === 4
              ? styles['act-table-head']
              : styles['act-dashboard-head']
          }
        >
          {currentStep == 4 ? (
            ''
          ) : (
            <div className={styles.act_backBtn} onClick={handlePrevStep}>
              <BackIcon />
            </div>
          )}
          {currentStep !== 4 ? (
            <div className={styles['act-dashboard-content']}>
              <HeadingComponent
                title="Acquire New C-Level Executive"
                subTitle="Let Actualized know your hiring preferences. We'll connect
                you with candidates that meet your criteria."
              />
            </div>
          ) : (
            <>
              <TableHeading
                title={
                  userData?.data && userData?.data[0]?.searchdata
                    ? `Matched ${
                        filterData.length > 0
                          ? filterData[0].searchdata.candidate_role
                          : userData.data[0].searchdata.candidate_role
                      } (${
                        filterData.length > 0
                          ? filterData[0].users.length
                          : userData.data[0].users.length
                      })`
                    : `No data available`
                }
                handlesearch={handleViewSearch}
                industryData={userData.data}
                filterData={filterData}
                onFilterChange={handleFilterChange}
              />
            </>
          )}
        </div>
        {currentStep === 4 && (
          <TableContent1
            userData={filterData.length > 0 ? filterData : userData.data}
          />
        )}
        {currentStep !== 4 && (
          <div className={` d-flex justify-content-around gap-3 p-4`}>
            <Col xs={12} md={5}>
              <div className={`${styles['squareBox']} border h-100`}>
                <ProgressBar
                  currentStep={currentStep}
                  stepLabels={stepLabels}
                  textAlign={true}
                />
                {currentStep === 1 && (
                  <PageContent
                    data={data[0]}
                    selected={formData[currentStep]}
                    handleChange={handleFormData}
                  />
                )}
                {currentStep === 2 && (
                  <PageContent2
                    data2={data[1]}
                    selected={formData[currentStep]}
                    handleChange={handleFormData}
                  />
                )}
                {currentStep === 3 && (
                  <PageContent3
                    data2={data[5]}
                    selected={formData[currentStep]}
                    handleChange={handleFormData}
                  />
                )}

                <div className={`${styles.act_stepsBtn} gap-3`}>
                  {currentStep !== 1 && (
                    <button
                      className={`act-btn act-border-pri-info d-flex gap-2 `}
                      onClick={handlePrevStep}
                    >
                      Back
                    </button>
                  )}

                  <button
                    type="submit"
                    disabled={
                      currentStep === 1
                        ? formData[currentStep] === ''
                        : currentStep === 2
                          ? formData[currentStep] === '' ||
                            Object.values(formData[currentStep]).length !== 5 ||
                            !Object.values(formData[currentStep]).every(
                              (x) => x !== '' || x.length !== 0,
                            )
                          : currentStep === 3
                            ? formData[currentStep] === '' ||
                              Object.values(formData[currentStep]).length !==
                                6 ||
                              !Object.values(formData[currentStep]).every(
                                (x) => x !== '' || x.length !== 0,
                              )
                            : false
                    }
                    className={`${styles.act_stepNext} ${
                      currentStep === 1
                        ? formData[currentStep] === ''
                          ? `${styles['act-disabled-btn']}`
                          : `${styles['act-primary-btn']} act-btn-primary`
                        : currentStep === 2
                          ? formData[currentStep] === '' ||
                            Object.values(formData[currentStep]).length !== 5 ||
                            !Object.values(formData[currentStep]).every(
                              (x) => x !== '' || x.length !== 0,
                            )
                            ? `${styles['act-disabled-btn']}`
                            : `${styles['act-primary-btn']} act-btn-primary`
                          : currentStep === 3
                            ? formData[currentStep] === '' ||
                              Object.values(formData[currentStep]).length !==
                                6 ||
                              !Object.values(formData[currentStep]).every(
                                (x) => x !== '' || x.length !== 0,
                              )
                              ? `${styles['act-disabled-btn']}`
                              : `${styles['act-primary-btn']} act-btn-primary`
                            : ''
                    }  fs-16 mt-0 p-3 fw-medium`}
                    onClick={handleNextStep}
                  >
                    Save & Next
                  </button>
                </div>
              </div>
            </Col>
            <Col xs={12} md={7} className="mt-3 mt-md-0">
              <div className={`${styles['squareBox']} w-100 border`}>
                <div className={styles.act_company_map}>
                  <USAMapChart />
                </div>
              </div>
            </Col>
          </div>
        )}
      </DashboardLayout>
    </div>
  )
}

export default Executive
