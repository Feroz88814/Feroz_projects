import React from 'react'
import { Card } from 'react-bootstrap'
import styles from '../Myaccount.module.scss'
import { setCommunicationPref } from '../../../pages/api/companiesLite'
import { showToast } from '../../Common/Methods'
import { getUserdetails } from '../../../pages/api/companiesOnboarding'

const CommunicationsPref = () => {
  const [preferStatus, setpreferStatus] = React.useState({
    account_security: false,
    privacy_data: false,
    product_updates: false,
    promotional_updates: false,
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


  React.useEffect(() => {
    getUserdetails()
      .then((res) => setpreferStatus(res.data.data[0]))
      .catch((err) => showToast(err.message))
  }, [])

  return (
    <div className="communicationPref">
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Account Security</h4>
        <Card.Body className="px-0">
          <div className={`row align-items-center `}>
            <div className="col">
              <p className="fs-20">
                Log In Alters - Notify me when my account is accessed from a new
                device or location.
              </p>
            </div>
            <div className="col p-0">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  onChange={(e) => onChange(e, 'account_security')}
                  checked={preferStatus.account_security}
                  type="checkbox"
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Updates and News</h4>
        <Card.Body className="px-0">
          <div className={`row align-items-center `}>
            <div className="col">
              <p className="fs-20">
                Product updates: Inform me about new features, improvements, or
                changes in the product..
              </p>
            </div>
            <div className="col p-0">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  type="checkbox"
                  checked={preferStatus.product_updates}
                  onChange={(e) => onChange(e, 'product_updates')}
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
            <div className="col p-0">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  type="checkbox"
                  checked={preferStatus.promotional_updates}
                  onChange={(e) => onChange(e, 'promotional_updates')}
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Privacy and Data</h4>
        <Card.Body className="px-0">
          <div className={`row align-items-center `}>
            <div className="col">
              <p className="fs-20">
                Privacy policy updates: Notify me about changes in the privacy
                policy.
              </p>
            </div>
            <div className="col p-0">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  type="checkbox"
                  checked={preferStatus.privacy_data}
                  onChange={(e) => onChange(e, 'privacy_data')}
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      <div className="col-md-12 mt-4 d-flex justify-content-center">
        <button onClick={setPreference} className="act-btn act-btn-primary">
          Save Changes
        </button>
      </div>
    </div>
  )
}
export default CommunicationsPref
