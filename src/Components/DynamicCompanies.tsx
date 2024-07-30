import React, { useState } from 'react'
import {
  searchCompanyData,
  createSearchCompanyData,
} from '../pages/api/companiesLite'
import { showToast } from './Common/Methods'
import { CustomDropdown } from './customDropdown'

const DynamicCompanies = ({ values, setValues, onChange }: any) => {
  const [companies, setCompanies] = useState<any[]>([])

  const [loading, setLoading] = useState(false)

  const [searchtext, setSearchtext] = useState('')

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
        searchCompanyData(reqBody)
          .then((res) => {
            if (res.data.success) setCompanies(res.data.data.results)
            else showToast(res.data.message)
          })
          .catch((err) => showToast(err.message))
          .finally(() => setLoading(false))
      }, 1000)
    } else setCompanies([])
  }, [searchtext])

  const names = companies?.map((el) => ({ label: el.name, value: el.name }))

  const addCompany = () => {
    const newCompany = { label: searchtext, value: searchtext }
    setValues([newCompany])
    const reqBody = {
      name: searchtext,
    }
    createSearchCompanyData(reqBody)
      .then((res) => showToast(res.data.message, 'success'))
      .catch((err) => showToast(err.message))
  }

  return (
    <div className="d-flex align-items-center gap-2">
      <CustomDropdown
        placeholder="Enter your Company*"
        values={values}
        labelShow
        className="w-100"
        loading={loading}
        options={names}
        noDataLabel={
          loading
            ? 'Please wait...'
            : searchtext.length <= 5
              ? 'Type to search Companies'
              : 'No Company Found? you can add it'
        }
        onChange={onChange}
        searchFn={(e: any) => setSearchtext(e.state.search)}
      />
      {!loading && searchtext?.length >= 5 && companies?.length === 0 && (
        <div style={{ width: '67px' }}>
          <button
            onClick={addCompany}
            className="act-btn act-btn-primary fs-16 mt-0"
          >
            Add
          </button>
        </div>
      )}
    </div>
  )
}

export default DynamicCompanies
