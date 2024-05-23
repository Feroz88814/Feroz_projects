import React from 'react'
import { Card } from 'react-bootstrap'
import styles from '../Myaccount.module.scss'
import { setDashCommunicationPref } from '../../../pages/api/dashboard'
import { showToast } from '../../Common/Methods'
import { getUserdetails } from '../../../pages/api/onboarding'

const CommunicationsPref = () => {
  const [preferStatus, setpreferStatus] = React.useState({
    email_Notification: '',
    email_Notification_dashboard: false,
    email_Notification_Job_Offer: false,
    email_Notification_for_Membership_status: false,
    account_security: false,
    product_updates: false,
    promotional_updates: false,
    if_you_are_active_in_a_search_process: false,
  })

  React.useEffect(() => {
    getUserdetails()
      .then((res) => setpreferStatus(res.data.data[0]))
      .catch((err) => showToast(err.message))
  }, [])

  const onChange = (value: string | boolean, key: string) => {
    setpreferStatus({ ...preferStatus, [key]: value })
  }

  const setPreference = () => {
    setDashCommunicationPref(preferStatus)
      .then((res) => {
        if (res.data.success) showToast('Changes Saved Successfully', 'success')
        else showToast('Something went wrong, try again later')
      })
      .catch((err) => showToast(err.message))
  }

  return (
    <div className="communicationPref">
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Insight and Jobs</h4>
        <Card.Body className="ps-0">
          <div className={`row ${styles.notifications_border}`}>
            <div className="col">
              <p className="fs-20">Email Notification</p>
              <p className="fs-20">- Would you like to be notified?</p>
            </div>
            <div className="col">
              <div className={`${styles.checkboxformswitch} form-check fs-20`}>
                <div className="row">
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      onChange={(e) =>
                        onChange(e.target.value, 'email_Notification')
                      }
                      value="Daily"
                      checked={preferStatus.email_Notification === 'Daily'}
                    />

                    <label className="form-check-label">Daily</label>
                  </div>
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      onChange={(e) =>
                        onChange(e.target.value, 'email_Notification')
                      }
                      value="Weekly"
                      checked={preferStatus.email_Notification === 'Weekly'}
                    />
                    <label className="form-check-label">Weekly</label>
                  </div>
                  <div className="col-3 ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      onChange={(e) =>
                        onChange(e.target.value, 'email_Notification')
                      }
                      value="Bi-Weekly"
                      checked={preferStatus.email_Notification === 'Bi-Weekly'}
                    />
                    <label
                      className="form-check-label"
                      style={{ textWrap: 'nowrap' }}
                    >
                      Bi-Weekly
                    </label>
                  </div>
                  <div className="col ms-4">
                    <input
                      className="form-check-input "
                      type="radio"
                      onChange={(e) =>
                        onChange(e.target.value, 'email_Notification')
                      }
                      value="None"
                      checked={preferStatus.email_Notification === 'None'}
                    />
                    <label className="form-check-label">None</label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className={`row ${styles.notifications_border} pt-4 pb-4`}>
            <div className="col">
              <p className="fs-20">
                Email Notification for changes in your dashboard
              </p>
              <p className="fs-20">- Would you like to be notified?</p>
            </div>
            <div className="col">
              <div className={`${styles.checkboxformswitch} form-check fs-20`}>
                <div className="row">
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'email_Notification_dashboard',
                        )
                      }
                      value="true"
                      checked={
                        preferStatus.email_Notification_dashboard === true
                      }
                    />

                    <label className="form-check-label">Yes</label>
                  </div>
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'email_Notification_dashboard',
                        )
                      }
                      value="false"
                      checked={
                        preferStatus.email_Notification_dashboard === false
                      }
                    />
                    <label className="form-check-label">No</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`row ${styles.notifications_border} pt-4 pb-4`}>
            <div className="col">
              <p className="fs-20">Email Notification Job Offer?</p>
              <p className="fs-20">- Would you like to be notified?</p>
            </div>
            <div className="col">
              <div className={`${styles.checkboxformswitch} form-check fs-20`}>
                <div className="row">
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'email_Notification_Job_Offer',
                        )
                      }
                      value="true"
                      checked={
                        preferStatus.email_Notification_Job_Offer === true
                      }
                    />

                    <label className="form-check-label">Yes</label>
                  </div>
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      value="false"
                      checked={
                        preferStatus.email_Notification_Job_Offer === false
                      }
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'email_Notification_Job_Offer',
                        )
                      }
                    />
                    <label className="form-check-label">No</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`row  ${styles.notifications_border} pt-4 pb-4`}>
            <div className="col">
              <p className="fs-20">Email Notification for Membership status</p>
              <p className="fs-20">- Would you like to be notified?</p>
            </div>
            <div className="col">
              <div className={`${styles.checkboxformswitch} form-check fs-20`}>
                <div className="row">
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      value="true"
                      checked={
                        preferStatus.email_Notification_for_Membership_status ===
                        true
                      }
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'email_Notification_for_Membership_status',
                        )
                      }
                    />

                    <label className="form-check-label">Yes</label>
                  </div>
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      value="false"
                      checked={
                        preferStatus.email_Notification_for_Membership_status ===
                        false
                      }
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'email_Notification_for_Membership_status',
                        )
                      }
                    />
                    <label className="form-check-label">No</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={`row pt-4 pb-4`}>
            <div className="col">
              <p className="fs-20">If you are active in a search process</p>
              <p className="fs-20">
                - Would you like to be notified about status and progress of
                search?
              </p>
            </div>
            <div className="col">
              <div className={`${styles.checkboxformswitch} form-check fs-20`}>
                <div className="row">
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      value="true"
                      checked={
                        preferStatus.if_you_are_active_in_a_search_process ===
                        true
                      }
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'if_you_are_active_in_a_search_process',
                        )
                      }
                    />

                    <label className="form-check-label">Yes</label>
                  </div>
                  <div className="col ms-3">
                    <input
                      className="form-check-input "
                      type="radio"
                      value="false"
                      checked={
                        preferStatus.if_you_are_active_in_a_search_process ===
                        false
                      }
                      onChange={(e) =>
                        onChange(
                          JSON.parse(e.target.value),
                          'if_you_are_active_in_a_search_process',
                        )
                      }
                    />
                    <label className="form-check-label">No</label>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>

      <Card className="mt-4 p-4 pb-3">
        <h4>Account Security</h4>
        <Card.Body className="ps-0">
          <div className={`row `}>
            <div className="col">
              <p className="fs-20">
                Product updates: Inform me about new features, improvements, or
                changes in the product.
              </p>
            </div>
            <div className="col">
              <div
                className={`${styles.checkboxformswitch} form-check form-switch`}
              >
                <input
                  className={`${styles.checkboxswitch} form-check-input`}
                  type="checkbox"
                  checked={preferStatus.account_security === true}
                  onChange={(e) =>
                    onChange(e.target.checked.toString(), 'account_security')
                  }
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      {/* <Card className="mt-4 p-4 pb-3">
        <h4>Updates and News</h4>
        <Card.Body className="ps-0">
          <div className={`row `}>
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
                  checked={preferStatus.product_updates === true}
                  onChange={(e) =>
                    onChange(e.target.checked.toString(), 'product_updates')
                  }
                />
              </div>
            </div>
          </div>
          <div className={`row mt-3`}>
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
                  checked={preferStatus.promotional_updates === true}
                  onChange={(e) =>
                    onChange(e.target.checked.toString(), 'promotional_updates')
                  }
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card> */}
      {/* <Card className="mt-4 p-4 pb-3">
          <h4>Privacy and Data</h4>
          <Card.Body className="ps-0">
            <div className={`row `}>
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
                    id="flexSwitchCheckChecked"
                    defaultChecked
                  />
                </div>
              </div>
            </div>
          </Card.Body>
        </Card> */}

      <div className="col-md-12 mt-4 d-flex justify-content-center">
        <button onClick={setPreference} className="act-btn act-btn-primary">
          Save Changes
        </button>
      </div>
    </div>
  )
}
export default CommunicationsPref
