import React from 'react'
import { Card } from 'react-bootstrap'
import styles from '../Myaccount.module.scss'
import { setCommunicationPref } from '../../../pages/api/companiesLite'
import { showToast } from '../../Common/Methods'

const CommunicationsPref = () => {
  const [preferStatus, setpreferStatus] = React.useState({
    accountSecurity: false,
    privacyData: false,
    productUpdate: false,
    promotionalUpdate: false,
  })
  const onChange = (e: React.ChangeEvent<HTMLInputElement>, key: string) => {
    setpreferStatus({ ...preferStatus, [key]: e.target.checked })
  }

  const setPreference = () => {
    setCommunicationPref(preferStatus)
      .then((res) => {
        if (res.data.success) showToast('Changes Saved Successfully', 'success')
        else showToast('Something went wrong, try again later')
      })
      .catch((err) => showToast(err.message))
  }

  return (
    <div className="communicationPref">
      <Card className="mt-4 p-4 pb-3">
        <h4>Account Security</h4>
        <Card.Body className="ps-0">
          <div className={`row align-items-center `}>
            <div className="col">
              <p className="fs-20">
                Log In Alters - Notify me when my account is accessed from a new
                device or location.
              </p>
            </div>
            <div className="col">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  onChange={(e) => onChange(e, 'accountSecurity')}
                  checked={preferStatus.accountSecurity}
                  type="checkbox"
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3">
        <h4>Updates and News</h4>
        <Card.Body className="ps-0">
          <div className={`row align-items-center `}>
            <div className="col">
              <p className="fs-20">
                Product updates: Inform me about new features, improvements, or
                changes in the product..
              </p>
            </div>
            <div className="col">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  type="checkbox"
                  checked={preferStatus.productUpdate}
                  onChange={(e) => onChange(e, 'productUpdate')}
                />
              </div>
            </div>
          </div>
          <div className={`row align-items-center mt-3`}>
            <div className="col">
              <p className="fs-20">
                Promotional updates: Inform me about new promotions.
              </p>
            </div>
            <div className="col">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  type="checkbox"
                  checked={preferStatus.promotionalUpdate}
                  onChange={(e) => onChange(e, 'promotionalUpdate')}
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3">
        <h4>Privacy and Data</h4>
        <Card.Body className="ps-0">
          <div className={`row align-items-center `}>
            <div className="col">
              <p className="fs-20">
                Privacy policy updates: Notify me about changes in the privacy
                policy.
              </p>
            </div>
            <div className="col">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  type="checkbox"
                  checked={preferStatus.privacyData}
                  onChange={(e) => onChange(e, 'privacyData')}
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      <div className="col-md-12 mt-4">
        <button onClick={setPreference} className="act-btn act-btn-primary">
          Save Changes
        </button>
      </div>
    </div>
  )
}
export default CommunicationsPref
