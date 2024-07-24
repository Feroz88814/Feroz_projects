import React, {  useEffect, useRef, useState } from 'react'
import { Offcanvas } from 'react-bootstrap'
import styles from '../ModalContent/modal.module.scss'
// import MyTabsComponent from '../../../../Common/navTabs';
import Datafetch from '../../../../../../Onboarding/DataFetching'
import BackIcon from '../../../../../../Components/Common/BackIcon'
import { searchCompanyLocationData } from '../../../../../../pages/api/companiesLite'
import { CustomDropdown } from '../../../../../customDropdown'

function ModalContent({ show, handleClose, activeKey, apiData, setFilterData, }: any) {
    // const { data } = Datafetch('c-suite-executive')
    const [location, setLocation] = useState<any[]>([]) // Changed to initialize as empty array
    const [selectedIndustry, setSelectedIndustry] = useState<any>([]) // Changed to string type
    const [enteredYears, setEnteredYears] = useState<number | string>('')
    const modalRef = useRef<HTMLDivElement>(null)
    const [countries, setCountries] = useState([])

    useEffect(() => {
        searchCompanyLocationData().then((res: any) => {
            if (res?.data.success) {
                setCountries(res?.data?.data)
            } else {
                console.log('Failed to fetch company data')
            }
        })
    }, [])



    const { data } = Datafetch('c-level-leader')
    const options = data[1]?.onboardingOption[0]?.onboading_dropdown?.map(
        (el: any) => ({
            value: el.items.replaceAll(',', '').replaceAll(' ', '_'),
            label: el.items,
        }),
    )
    const locationState = countries?.map((el: any) => ({
        value: el.state,
        label: el.state,
    }))

    useEffect(() => {
        setSelectedIndustry([])
        setEnteredYears('')
        setLocation([])
    }, [activeKey])

    const applyFilters = () => {
        let filteredData = [...apiData]
        if (selectedIndustry.length > 0) {
            filteredData = filteredData.filter((el: any) =>
                el.target_industry.includes(selectedIndustry[0].value),
            )
        }
        if (location.length > 0) {
            filteredData = filteredData.filter(
                (el: any) => el.location === location[0].value,
            )
        }
        if (enteredYears !== '') {
            filteredData = filteredData.filter(
                (el: any) => el.years_of_experience === enteredYears,
            )
        }
        setFilterData(filteredData)
    }

    useEffect(() => {
        applyFilters()
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [selectedIndustry, location, enteredYears])


    return (
        <div>
            <Offcanvas
                className={`${styles.preferencesModal}`}
                show={show}
                onHide={handleClose}
                placement="end"
            >
                <Offcanvas.Header
                    className={`${styles.preferencesModalHead} py-3 px-4`}
                    closeButton

                >
                    <Offcanvas.Title className={styles.modalhead}><BackIcon strokeColor="#000000" onClick={handleClose} className={styles.backicon_style} />Filter</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body className={`${styles.preferencesModalBody} p-0`}>
                    <div className={`${styles.preferencesTabs}`}>
                        <div
                            ref={modalRef}
                            className={`filter-contect`}
                            style={{
                                display: show ? 'block' : 'none',
                            }}
                        >
                            <div className="m-4">
                                <label className="fw-semibold fs-20">Industry Sector</label>
                                <CustomDropdown
                                    placeholder="Select Industry"
                                    values={selectedIndustry}
                                    onChange={(selected: any) => setSelectedIndustry(selected)}
                                    options={options}
                                    className="mt-2"
                                />
                                <label className="fw-semibold fs-20 pt-2">Location</label>
                                <CustomDropdown
                                    placeholder="Select Location"
                                    values={location}
                                    onChange={(selected: any) => setLocation(selected)}
                                    options={locationState}
                                    className="mt-2"
                                />
                                <label className="fw-semibold fs-20 pt-2">Total experience in the role</label>
                                <div className={`form-floating`}>
                                    <input
                                        value={enteredYears as number}
                                        type="number"
                                        className="form-control"
                                        autoComplete="off"
                                        placeholder=" "
                                        onChange={(e: any) => setEnteredYears(parseInt(e.target.value))}
                                    />
                                    <label htmlFor="no_of_years" className="form-label px-0">
                                        Enter number of years
                                    </label>
                                </div>
                            </div>
                        </div>
                    </div>
                </Offcanvas.Body>
            </Offcanvas>
        </div>
    )
}

export default ModalContent
