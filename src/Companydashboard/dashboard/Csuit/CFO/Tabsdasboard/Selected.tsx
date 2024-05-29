import React from 'react'
import styles from './tabsdashboard.module.scss'
import DismissibleAlert from '../../../../Common/dismisbox'
import WarningIcon from '../../../../../../public/images/svg/warning.svg'

import Profile2 from '../Tabscontent/Profile/Profile2'

const Selected = (props: any) => {
  const { setLoading, searchParams } = props
  return (
    <>
      {props.userData && props.userData?.length === 0 ? (
        <p className="d-flex justify-content-center align-items-center fw-semibold fs-32 mt-4 ">
          NO DATA FOUND
        </p>
      ) : (
        <>
          <DismissibleAlert
            title="To close your search,"
            title2="enter salary details and make the payment to initiate a new search."
            icon={WarningIcon}
          />
          <div className={`${styles['act-interview-grid']} col-md-12`}>
            <div className={`${styles['act-cardtab-content']}`}>
              <Profile2
                user={props.userData?.reverse()}
                setLoading={setLoading}
                searchParams={searchParams}
              />
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default Selected
