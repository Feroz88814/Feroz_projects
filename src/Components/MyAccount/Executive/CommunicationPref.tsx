import React from 'react'
import { Card } from 'react-bootstrap'
import styles from '../Myaccount.module.scss'

const CommunicationsPref = ({ data, hidePref }: any) => {
  console.log(data, 'data')
  return (
    <div className="communicationPref">
      {!hidePref && (
        <Card className="mt-4 p-4 pb-3">
          <h4>Insight and Jobs</h4>
          <Card.Body className="ps-0">
            <div className={`row ${styles.notifications_border}`}>
              <div className="col">
                <p className="fs-20">Email Notification</p>
                <p className="fs-20">- Would you like to be notified?</p>
              </div>
              <div className="col">
                <div
                  className={`${styles.checkboxformswitch} form-check fs-20`}
                >
                  <div className="row">
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="emailnotification"
                        id="flexRadioDefault1"
                        defaultChecked
                      />

                      <label className="form-check-label">Daily</label>
                    </div>
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="emailnotification"
                        id="flexRadioDefault1"
                      />
                      <label className="form-check-label">Weekly</label>
                    </div>
                    <div className="col-3 ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="emailnotification"
                        id="flexRadioDefault1"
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
                        name="emailnotification"
                        id="flexRadioDefault1"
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
                <div
                  className={`${styles.checkboxformswitch} form-check fs-20`}
                >
                  <div className="row">
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="dashboardnotification"
                        id="flexRadioDefault1"
                        checked
                      />

                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="dashboardnotification"
                        id="flexRadioDefault1"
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
                <div
                  className={`${styles.checkboxformswitch} form-check fs-20`}
                >
                  <div className="row">
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="jobnotification"
                        id="flexRadioDefault1"
                        checked
                      />

                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="jobnotification"
                        id="flexRadioDefault1"
                      />
                      <label className="form-check-label">No</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className={`row  ${styles.notifications_border} pt-4 pb-4`}>
              <div className="col">
                <p className="fs-20">
                  Email Notification for Membership status
                </p>
                <p className="fs-20">- Would you like to be notified?</p>
              </div>
              <div className="col">
                <div
                  className={`${styles.checkboxformswitch} form-check fs-20`}
                >
                  <div className="row">
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="membershipnotification"
                        id="flexRadioDefault1"
                        checked
                      />

                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="membershipnotification"
                        id="flexRadioDefault1"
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
                  - Would you like to be notified about statusand progress of
                  search?
                </p>
              </div>
              <div className="col">
                <div
                  className={`${styles.checkboxformswitch} form-check fs-20`}
                >
                  <div className="row">
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="searchnotification"
                        id="flexRadioDefault1"
                        checked
                      />

                      <label className="form-check-label">Yes</label>
                    </div>
                    <div className="col ms-3">
                      <input
                        className="form-check-input "
                        type="radio"
                        name="searchnotification"
                        id="flexRadioDefault1"
                      />
                      <label className="form-check-label">No</label>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card.Body>
        </Card>
      )}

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
                  id="flexSwitchCheckChecked"
                  defaultChecked
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3">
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
                  id="flexSwitchCheckChecked"
                  defaultChecked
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
                  id="flexSwitchCheckChecked"
                  defaultChecked
                />
              </div>
            </div>
          </div>
        </Card.Body>
      </Card>
      {hidePref && (
        <Card className="mt-4 p-4 pb-3">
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
        </Card>
      )}

      <div className="col-md-12 mt-4">
        <button type="submit" className="act-btn act-btn-primary">
          Save Changes
        </button>
      </div>
    </div>
  )
}
export default CommunicationsPref
