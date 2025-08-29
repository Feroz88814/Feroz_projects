import React, { useMemo, useState } from 'react'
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
import {
  companyCreateSearch,
  companyUpdateSearch,
  getSearchData,
  searchCompanyLocationData,
} from '../../../pages/api/companiesLite'
import dynamic from 'next/dynamic'
//import TableContent1 from './Pagecontent/tableContent1'

import { showToast } from '../../../Components/Common/Methods'
import ModalOverlay from '../../../Onboarding/Common/screenOverlay'
import { Gatekeeper } from '../../../Components/Common/GateKeeper'
import axios from 'axios'
import { base_url } from '../../../pages/api/base'
import Head from 'next/head'
import FlickrLoader from '../../Common/fickrLoader'

const initialValues = {
  1: '',
  2: '',
  3: { inp2: 0 },
}
const DashboardLayout = dynamic(
  () => {
    return import('../..')
  },
  { ssr: false },
)
const Executive = ({ heading }: any) => {
  const router = useRouter()
  const [userData, setUserData] = React.useState<any>([])
  const totalSteps = 4
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<any>(initialValues)
  const [searchId, setSearchId] = useState<any>()
  const [searchFilter, setSearchFilter] = useState<any>()
  const [loading, setLoading] = useState(false)
  const [mapLoading, setMapLoading] = React.useState(false)
  const [countries, setCountries] = useState<
    { state: string; state_code: string; _id: string }[] | undefined
  >()
  const checkType = router?.query?.exe
  React.useEffect(() => {
    searchCompanyLocationData()
      .then((res) => setCountries(res.data.data))
      .catch((err) => showToast(err.message))
  }, [])

  const apiResCountries = Object.entries(searchFilter?.locations?.[0] || {})
  const apiResCountriesNames = apiResCountries.map((el) => el[0])

  const mapCountries = countries?.filter((country) =>
    apiResCountriesNames.includes(country.state),
  )

  const chart = useMemo(() => {
    return mapCountries?.map((tr) => ({
      id: 'US-' + tr.state_code,
      value: apiResCountries.find((ew) => ew[0] === tr.state)?.[1] || null,
    }))
  }, [mapCountries, apiResCountries])

  React.useEffect(() => {
    if (!searchId) return
    const timer = setTimeout(() => {
      if (currentStep === 2) {
        const industrySelected = formData[2]?.select?.length > 0
        const min = +formData[2]?.inp3
        const max = +formData[2]?.inp4

        const minEntered = min > 0
        const maxEntered = max > 0
        const bothRevenueEntered = minEntered && maxEntered

        const allFieldsEmpty =
          !industrySelected &&
          (!formData[2]?.inp3 || formData[2]?.inp3 === '') &&
          (!formData[2]?.inp4 || formData[2]?.inp4 === '')

        const shouldCallApi =
          industrySelected || bothRevenueEntered || allFieldsEmpty

        if (shouldCallApi) {
          if (bothRevenueEntered && min > max) {
            showToast('Minimum range cannot be greater than the maximum range')
            return
          }

          const reqPayload = allFieldsEmpty
            ? {
                search_id: searchId,
                candidate_role: formData[1]?.[0]?.value,
              }
            : {
                search_id: searchId,
                target_industry: industrySelected
                  ? formData[2].select.map((x: any) => x.value)
                  : [],
                min_revenue: minEntered ? min * 1000000 : undefined,
                max_revenue: maxEntered ? max * 1000000 : undefined,
                candidate_role: formData[1]?.[0]?.value,
              }

          setMapLoading(true)
          companyUpdateSearch(reqPayload)
            .then((res: any) => {
              setSearchFilter(res?.data)
              setMapLoading(false)
            })
            .catch((err) => {
              showToast(err.message)
              setMapLoading(false)
            })
        }
      }

      if (currentStep === 3) {
        const focusAreaSelected = formData[3]?.select?.length > 0
        const workExp = formData[3]?.inp1
        const minExpRole = formData[3]?.inp2
        const minComp = +formData[3]?.inp4
        const maxComp = +formData[3]?.inp5

        const minCompEntered = minComp > 0
        const maxCompEntered = maxComp > 0
        const bothCompEntered = minCompEntered && maxCompEntered

        const allStep3FieldsEmpty =
          !focusAreaSelected &&
          (!workExp || workExp === '') &&
          (!minExpRole || minExpRole === '') &&
          (!formData[3]?.inp4 || formData[3]?.inp4 === '') &&
          (!formData[3]?.inp5 || formData[3]?.inp5 === '')

        const shouldCallApi =
          focusAreaSelected ||
          workExp ||
          minExpRole ||
          bothCompEntered ||
          allStep3FieldsEmpty

        if (shouldCallApi) {
          if (bothCompEntered && minComp > maxComp) {
            showToast('Minimum range cannot be greater than the maximum range')
            return
          }

          const reqPayload: any = allStep3FieldsEmpty
            ? {
                search_id: searchId,
                target_industry: formData[2]?.select.map((x: any) => x.value),
                min_revenue: formData[2]?.inp3 * 1000000,
                max_revenue: formData[2]?.inp4 * 1000000,
                candidate_role: formData[1]?.[0]?.value,
              }
            : {
                search_id: searchId,
                target_industry: formData[2]?.select.map((x: any) => x.value),
                min_revenue: formData[2]?.inp3 * 1000000,
                max_revenue: formData[2]?.inp4 * 1000000,
                candidate_role: formData[1]?.[0]?.value,
                expected_focus_area: focusAreaSelected
                  ? formData[3].select.map((x: any) => x.value)
                  : [],
                work_experience: workExp,
                min_experience_in_role: minExpRole,
                min_experience_in_role_public_company: formData[3]?.inp3,
                min_compensation: minCompEntered
                  ? minComp * 1000000
                  : undefined,
                max_compensation: maxCompEntered
                  ? maxComp * 1000000
                  : undefined,
                search_status: true,
                search_closure_comment: '',
                search_closure_reason: '',
                search_closure_time_stamp: '',
              }

          setMapLoading(true)
          companyUpdateSearch(reqPayload)
            .then((res: any) => {
              setSearchFilter(res?.data)
              setMapLoading(false)
            })
            .catch((err) => {
              showToast(err.message)
              setMapLoading(false)
            })
        }
      }
    }, 500) // Debounce delay in milliseconds

    return () => clearTimeout(timer)
  }, [currentStep, formData, searchId])

  const StableMapChart = React.memo(({ chart }: { chart: any }) => {
    return <USAMapChart className={styles.map} chart={chart} />
  })

  StableMapChart.displayName = 'StableMapChart'

  const handleNextStep = () => {
    setLoading(true)
    if (currentStep < totalSteps) {
      if (currentStep == 1) {
        companyCreateSearch({
          ...formData,
          type: router?.query?.exe?.includes('CSuiteLeader')
            ? 'c-suite-executive'
            : 'c-suite-successor',
        })
          .then((res) => {
            if (res?.success) {
              setSearchId(res?.data?._id)
              const reqPayload: any = {
                search_id: res?.data?._id,
                candidate_role: formData[1]?.[0]?.value,
              }
              companyUpdateSearch(reqPayload)
                .then((res: any) => {
                  setCurrentStep(currentStep + 1)
                  setSearchFilter(res?.data)
                })
                .catch((err) => showToast(err.message))
            }
          })
          .catch((err) => showToast(err.message))
          .finally(() => setLoading(false))
      } else if (currentStep == 2) {
        if (+formData[2].inp3 > +formData[2].inp4) {
          showToast('minimum range cannot be greater than the maximum range')
          setLoading(false)
          return
        }
        setLoading(true)
        const reqPayload: any = {
          search_id: searchId,
          target_industry: formData[2].select.map((x: any) => x.value),
          min_revenue: formData[2].inp3 * 1000000,
          max_revenue: formData[2].inp4 * 1000000,
          candidate_role: formData[1]?.[0]?.value,
        }
        companyUpdateSearch(reqPayload)
          .then((res: any) => {
            setCurrentStep(currentStep + 1)
            setSearchFilter(res?.data)
          })
          .catch((err) => showToast(err.message))
          .finally(() => setLoading(false))
      } else if (currentStep == 3) {
        if (+formData[3].inp4 > +formData[3].inp5) {
          showToast('minimum range cannot be greater than the maximum range')
          setLoading(false)
          return
        }
        setLoading(true)

        const reqPayload: any = {
          search_id: searchId,
          target_industry: formData[2].select.map((x: any) => x.value),
          min_revenue: formData[2].inp3 * 1000000,
          max_revenue: formData[2].inp4 * 1000000,
          candidate_role: formData[1]?.[0]?.value,
          expected_focus_area: formData[3].select.map((x: any) => x.value),
          work_experience: formData[3].inp1,
          min_experience_in_role: formData[3].inp2,
          min_experience_in_role_public_company: formData[3].inp3,
          min_compensation: formData[3].inp4 * 1000000,
          max_compensation: formData[3].inp5 * 1000000,
          search_status: true,
          search_closure_comment: '',
          search_closure_reason: '',
          search_closure_time_stamp: '',
        }
        companyUpdateSearch(reqPayload)
          .then((res: any) => {
            setSearchFilter(res?.data)
            if (res?.data?.success) {
              getSearchData(searchId)
                .then((res: any) => {
                  setUserData(res?.data)
                  const link = `/companieslite/matched/${res?.data?.data?.[0]?.searchdata?.candidate_type}/${res?.data?.data?.[0]?.searchdata?._id}`

                  window.location.href = link
                })
                .catch((err) => showToast(err.message))
            }
          })
          .catch((err) => showToast(err.message))
        //.finally(() => setLoading(false))
      }
    }
  }
  const [reload, setReload] = useState(false)

  React.useEffect(() => {
    const fetchData = async () => {
      try {
        //setLoading(true)
        if (searchId && reload) {
          const response = await getSearchData(searchId)
          if (response && response.data) {
            setUserData(response.data)
          } else {
            console.error('Empty response data')
          }
          setReload(false)
        }
        //setLoading(false)
      } catch (error) {
        console.error('Error fetching data:', error)
        //setLoading(false)
      }
    }
    if (searchId) {
      fetchData()
    }
  }, [searchId, reload])

  const stepLabels = ['Role', 'Target Companies', 'Role Information']
  const handlePrevStep = () => {
    setValidate('')
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      setFormData({ ...formData, [currentStep]: '' })
    } else {
      router.push('/companieslite/executive')
    }
  }

  const handleViewSearch = () => router.push(`/companieslite/currentsearch`)

  const { data } = Datafetch('c-level-leader')
  const [validate, setValidate] = useState<any>()
  const handleFormData = (val: any) => {
    if (
      currentStep === 2 &&
      (parseFloat(val?.inp3) <= 0 ||
        parseFloat(val?.inp4) <= 0 ||
        parseFloat(val?.inp3) > parseFloat(val?.inp4))
    ) {
      setValidate('Invalid revenue range')
    } else if (
      currentStep === 3 &&
      (parseFloat(val?.inp4) <= 0 ||
        parseFloat(val?.inp5) <= 0 ||
        parseFloat(val?.inp4) > parseFloat(val?.inp5))
    ) {
      setValidate('Invalid compensation range')
    } else {
      setValidate('')
    }
    setFormData({ ...formData, [currentStep]: val })
  }

  console.log('--val--', validate)
  const [filterData, setFilterData] = useState<any>([])
  const handleFilterChange = (filteredData: any) => {
    setFilterData(filteredData)
  }
  const getTitle = formData[1]?.[0]?.value?.match(/\((.*?)\)/)
  const totlaCounts =
    searchFilter?.totalCount >= 0
      ? searchFilter?.totalCount +
        ' ' +
        (getTitle?.[1] === undefined
          ? formData[1]?.[0]?.value
          : getTitle?.[1]) +
        's'
      : ''
  const undeclared = searchFilter?.locations?.filter(
    (va: any) => va.undeclared || va.undefined,
  )?.[0]
  const [dataSuccessor, setDataSuccessor] = useState<any>()
  React.useEffect(() => {
    if (checkType === 'CLevelSuccessor') {
      axios
        .post(base_url + '/csute-onboarding', {
          csutes: ['c-level-successor'],
        })
        .then((response: any) => {
          const findOptions: any = response?.data?.data?.filter(
            (itm: any) => itm.keyAttr === 'my-direct-manager-is',
          )?.[0]?.onboardingOption?.[1]?.multilevel_dropdown
          setDataSuccessor(findOptions)
        })
    }
  }, [])

  const getMainOptionsForSubOption = (subOptionName: any) => {
    return (dataSuccessor &&
      dataSuccessor
        .filter((mainOption: any) =>
          mainOption.sub_options.some(
            (sub: { sub_options: any }) =>
              sub.sub_options === subOptionName?.trim(),
          ),
        )
        .map((mainOption: { main_option: any }) => mainOption.main_option))?.[0]
  }

  return (
    <div>
      <Gatekeeper>
        <Head>
          <title>Actualized | Acquire Talent</title>
        </Head>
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
              <div className={styles.act_backBtn1}>
                <BackIcon onClick={handlePrevStep} />
              </div>
            )}
            {currentStep !== 4 ? (
              <div className={styles['act-dashboard-content']}>
                <HeadingComponent
                  title={`Acquire New ${
                    heading ? heading : 'C-Level Executive'
                  }`}
                  subTitle="Let Actualized know your hiring preferences. We'll connect
                you with candidates that meet your criteria."
                />
              </div>
            ) : (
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
                // filterData={filterData}
                onFilterChange={handleFilterChange}
              />
            )}
          </div>
          {/* {currentStep === 4 && (
            <TableContent1
              userData={filterData.length > 0 ? filterData : userData.data}
              setReload={setReload}
            />
          )} */}
          {/* {currentStep !== 4 && (
            <div className="row p-4">
              <ProgressBar
                currentStep={currentStep}
                stepLabels={stepLabels}
                textAlign={true}
              />
            </div>
          )} */}

          {/* {currentStep === 4 && (
            <TableContent1
              userData={filterData.length > 0 ? filterData : userData.data}
              setReload={setReload}
            />
          )} */}
          {currentStep !== 4 && (
            <div className="row pt-4 px-4">
              <Col xs={12} md={5} className={styles.mobile_dropdown}>
                <div className={`${styles['squareBox']} border h-100`}>
                  <ProgressBar
                    currentStep={currentStep}
                    stepLabels={stepLabels}
                    textAlign={true}
                  />
                </div>
              </Col>
            </div>
          )}
          {currentStep !== 4 && (
            <div className="row pb-4 px-4 flex-column-reverse flex-md-row">
              <Col xs={12} md={5} className={styles.mobile_dropdown}>
                <div className={`${styles['squareBox']} border h-100`}>
                  {currentStep === 1 && (
                    <PageContent
                      data={checkType === 'CLevelSuccessor' ? data[6] : data[0]}
                      selected={formData[currentStep]}
                      handleChange={handleFormData}
                      heading={heading ? heading : 'C-Level Executive'}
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
                      formSelect={formData}
                      data={formData}
                      userRoles={getMainOptionsForSubOption(
                        formData[1]?.[0]?.value,
                      )}
                    />
                  )}
                  <div className="p-2 error">{validate} </div>
                </div>
                <div className="mt-3">
                  <div
                    className={`${styles.act_stepsBtn} ${styles.btn_grp} gap-3 `}
                  >
                    {currentStep !== 1 && (
                      <button
                        className={`act-btn act-border-pri-info d-flex gap-2 w-100 d-flex justify-content-center`}
                        onClick={handlePrevStep}
                      >
                        Back
                      </button>
                    )}

                    <button
                      type="submit"
                      disabled={
                        currentStep === 1
                          ? Array.isArray(formData[currentStep])
                            ? formData[currentStep].length === 0
                            : formData[currentStep] === ''
                          : currentStep === 2
                            ? formData[currentStep] === '' ||
                              Object.values(formData[currentStep]).length !==
                                3 ||
                              !Object.values(formData[currentStep]).every(
                                (x) => x !== '' || x.length !== 0,
                              ) ||
                              validate !== ''
                            : currentStep === 3
                              ? formData[currentStep] === '' ||
                                Object.values(formData[currentStep]).length !==
                                  4 ||
                                !Object.values(formData[currentStep]).every(
                                  (x) => x !== '' || x.length !== 0,
                                ) ||
                                validate !== ''
                              : false
                      }
                      className={`${styles.act_stepNext} ${
                        currentStep === 1
                          ? (
                              Array.isArray(formData[currentStep])
                                ? formData[currentStep].length === 0
                                : formData[currentStep] === ''
                            )
                            ? `${styles['act-disabled-btn']}`
                            : `${styles['act-primary-btn']} act-btn-primary`
                          : currentStep === 2
                            ? formData[currentStep] === '' ||
                              Object.values(formData[currentStep]).length !==
                                3 ||
                              !Object.values(formData[currentStep]).every(
                                (x) => x !== '' || x.length !== 0,
                              ) ||
                              validate !== ''
                              ? `${styles['act-disabled-btn']}`
                              : `${styles['act-primary-btn']} act-btn-primary`
                            : currentStep === 3
                              ? formData[currentStep] === '' ||
                                Object.values(formData[currentStep]).length !==
                                  4 ||
                                !Object.values(formData[currentStep]).every(
                                  (x) => x !== '' || x.length !== 0,
                                ) ||
                                validate !== ''
                                ? `${styles['act-disabled-btn']}`
                                : `${styles['act-primary-btn']} act-btn-primary`
                              : ''
                      }  fs-16 mt-0 p-3 fw-medium w-100`}
                      onClick={handleNextStep}
                    >
                      Save & Next
                    </button>
                  </div>
                </div>
              </Col>
              <Col xs={12} md={7}>
                <div className={`${styles['squareBox']} border`}>
                  {totlaCounts && (
                    <>
                      <h5 className="d-flex text-primary justify-content-end pt-3 px-3">
                        {totlaCounts}
                      </h5>
                      <h6 className="d-flex text-primary justify-content-end px-3">
                        {undeclared &&
                          `Undeclared Location : ${undeclared?.undeclared}`}
                      </h6>
                    </>
                  )}
                  <div
                    className={styles['act_company_map']}
                    style={{ position: 'relative' }}
                  >
                    {mapLoading && (
                      <div className={styles.loaderOverlay}>
                        <div className={styles.loader} />
                      </div>
                    )}
                    <StableMapChart chart={chart} />
                  </div>
                </div>
              </Col>
            </div>
          )}
        </DashboardLayout>
      </Gatekeeper>
      {loading && (
        <>
          <ModalOverlay />
          <FlickrLoader />
          {currentStep === 3 && (
            <div className={styles.loadingTextOverlay}>
              <p className={styles.overlayText}>
                Your executive shortlist is seconds away...
              </p>
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Executive
