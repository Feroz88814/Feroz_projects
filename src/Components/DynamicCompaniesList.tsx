import React, { useState } from 'react'
//import { createSearchCompanyData } from '../pages/api/companiesLite'
import { showToast } from './Common/Methods'
import { searchCompanyList } from '../pages/api/dashboard'
import CustomMultiSelect from './customDropdown/CustomMultiSelect'

const DynamicCompaniesList = ({
  values,
  //setValues,
  //onChange,
  setSelectedvalues,
}: any) => {
  const [companies, setCompanies] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [searchtext, setSearchtext] = useState<any>()
  const timer = React.useRef<any>(null)

  React.useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current)
    }
    if (searchtext?.trim()) {
      timer.current = setTimeout(() => {
        setLoading(true)
        const reqBody = {
          searchtext,
        }
        searchCompanyList(reqBody)
          .then((res) => {
            if (res.data.success && res.data.data.count > 0) {
              setCompanies(res.data.data.results)
            } else {
              const Obj: any = {
                name: searchtext,
              }
              setCompanies([Obj])
            }
          })
          .catch((err) => {
            !err.response ? showToast('Networ Error') : showToast(err.message)
          })
          .finally(() => setLoading(false))
      }, 1000)
    }
  }, [searchtext])

  const names = companies?.map((el) => ({
    label: el.name,
    value: el.name,
    verified: el.is_verified || false,
  }))

  return (
    <div className="d-flex align-items-center gap-2">
      <div className="form-floating form-group act-bgtransparent my-3 me-xl-5 pe-xl-5 w-100">
        <CustomMultiSelect
          options={names || ''}
          noOptionsMessage={`${
            loading ? 'Please wait...' : 'No Company Found? you can add it'
          } `}
          placeholder={'Search and choose companies'}
          selectedvalues={values}
          setSelectedvalues={setSelectedvalues}
          setSearchtext={setSearchtext}
        />
        {/* {!loading && searchtext?.length > 5 && companies?.length === 0 && (
          <button
            onClick={addCompany}
            className="act-btn act-btn-primary fs-16 mt-0"
          >
            Add
          </button>
        )} */}
      </div>
    </div>
  )
}

export default DynamicCompaniesList
