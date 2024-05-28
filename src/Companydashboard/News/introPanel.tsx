// components/IntroPanel.tsx
import React from 'react'
import styles from './News.module.scss'
import { CommonContext } from '../../Components/Common/GlobalContext'
import { CapitalizeFirstLetter } from '../../Components/Common/Methods'

export function formatDate(inputDate: Date) {
  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ]
  const days = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ]

  const date = new Date(inputDate)
  const dayOfWeek = days[date.getDay()]
  const dayOfMonth = date.getDate()
  const month = months[date.getMonth()]

  let daySuffix
  if (dayOfMonth % 10 === 1 && dayOfMonth !== 11) {
    daySuffix = 'st'
  } else if (dayOfMonth % 10 === 2 && dayOfMonth !== 12) {
    daySuffix = 'nd'
  } else if (dayOfMonth % 10 === 3 && dayOfMonth !== 13) {
    daySuffix = 'rd'
  } else {
    daySuffix = 'th'
  }

  return `${dayOfWeek}, ${dayOfMonth}${daySuffix} ${month}`
}
export const formattedDate = formatDate(new Date())

const IntroPanel = () => {
  const { userDetails } = React.useContext(CommonContext)

  return (
    <div className="act-panel act-panel--shadow mt-3">
      <span
        className={`${styles['act-paneldate']} fs-20 txt-blue-50 fw-medium`}
      >
        {formattedDate}
      </span>
      <h4 className={`${styles['act-panel-leadtxt']} fw-semibold mt-2 mb-0`}>
        Good day,
        {' ' +
          CapitalizeFirstLetter(userDetails?.first_name) +
          (userDetails?.last_name
            ? ' ' + CapitalizeFirstLetter(userDetails?.last_name)
            : '')!}
      </h4>
    </div>
  )
}

export default IntroPanel
