import React from 'react'
import Image from 'next/image'
import warningIcon from '../../../public/images/SalaryComparison/Danger_Circle.svg'
import styles from '../../Salarycomparison/Common/Comparison.module.scss'
interface RoleErrorMessageProps {
  message: string
}

const RoleErrorMessage: React.FC<RoleErrorMessageProps> = ({ message }) => {
  if (!message) return null

  return (
    <div
      className={`${styles.role_error} p-2 rounded d-flex fs-14 gap-2 align-items-center mt-3`}
    >
      <Image src={warningIcon} alt="warning" />
      <span>{message}</span>
    </div>
  )
}

export default RoleErrorMessage
