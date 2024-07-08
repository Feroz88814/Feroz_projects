import React from 'react'
import { Card, Table } from 'react-bootstrap'
import styles from '../Myaccount.module.scss'
import Link from 'next/link'
import Image from 'next/image'
import pencil from '../../../../public/images/svg/dashboard/pencil.svg'
import trash from '../../../../public/images/svg/dashboard/trash3.svg'
import eye from '../../../../public/images/svg/dashboard/eye.svg'
import visa from '../../../../public/images/dashboard/visa.png'

const MemberShip = ({ data }: any) => {
  return (
    <div>
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Membership Details</h4>
        <Card.Body className="ps-0">
          <div className={`row `}>
            <div className="form-floating form-group col-12 col-md-6 col-lg-6 ">
              <div className="static-text">Membership Status</div>
              <p className="fs-18 fw-semibold">{data?.status || 'Free'}</p>
            </div>
            <div className="form-floating pt-3 pt-md-0 form-group col-12 col-md-6 col-lg-6">
              <div className="static-text">Membership Since</div>
              <p className="fs-18 fw-semibold">
                {data?.date || '18 October 2023'}
              </p>
            </div>
          </div>
        </Card.Body>
      </Card>
      <Card className="mt-4 p-4 pb-3">
        <h4>Billing Details</h4>
        <Card.Body className="ps-0">
          <div className="myaccount_form row gy-3">
            <div className="col">
              <Card className={`${styles.membership_card}`}>
                <Card.Header className={`${styles.card_header}`}>
                  <div className="row">
                    <div className="col-6">ABC Bank</div>
                    <div className="col-6" style={{ textAlign: 'right' }}>
                      <Link className={`${styles.member_round}`} href={''}>
                        <Image src={pencil} alt="pencil icon" width={20} />
                      </Link>
                      <Link className={`${styles.member_round} `} href={''}>
                        <Image src={trash} alt="pencil icon" width={20} />
                      </Link>
                    </div>
                  </div>
                </Card.Header>
                <Card.Body className={`${styles.card_body}`}>
                  <h6 className={`${styles.card_number_head}`}>CARD NUMBER</h6>
                  <p className={`${styles.card_number}`}>
                    XXXX XXXX XXXX XXXX 3578
                  </p>
                </Card.Body>
                <Card.Footer className={`${styles.card_footer}`}>
                  <div className="row">
                    <div className="col-md-6">
                      <h6 className={`${styles.card_number_head}`}>
                        CARD NAME
                      </h6>
                      <p> Christie Rose</p>
                    </div>
                    <div
                      className="col-6"
                      style={{ textAlign: 'right', paddingTop: '5px' }}
                    >
                      <Image src={visa} alt="visa" />
                    </div>
                  </div>
                </Card.Footer>
              </Card>
            </div>
            <div className="col-md-6">
              {' '}
              <div
                className={`${styles.addnewcard} d-flex justify-content-center align-items-center `}
              >
                <button
                  type="button"
                  className="act-btn act-border just act-border-pri mb-4"
                >
                  Add a new card
                </button>
              </div>
            </div>
          </div>
        </Card.Body>
        <div className={`${styles.member_notes} p-4 pb-3`}>
          <p className="fw-semibold">
            Note : Billed on the first of every month, next billing on 01 July,
            2024
          </p>
        </div>
      </Card>
      <Card className="mt-4 p-4 pb-3">
        <h4 className={styles.head}>Invoice Details</h4>
        <Card.Body className="ps-0">
          <div className="row">
            <div className={`${styles.invoicedetails} col-md-8 `}>
              <Table bordered>
                <thead>
                  <tr>
                    <th className={`${styles.tablebgheader}`}>
                      Invoice Number
                    </th>
                    <th className={`${styles.tablebgheader}`}>Due Date</th>
                    <th className={`${styles.tablebgheader}`}>Status</th>
                    <th className={`${styles.tablebgheader}`}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>123456712345</td>
                    <td>11/11/23</td>
                    <td>
                      <div className={`${styles.tableStatuspaid}`}> Paid</div>
                    </td>
                    <td>
                      <div>
                        <Link className={``} href={'#'}>
                          <Image src={eye} alt="View" width={16} />
                        </Link>
                        <Link
                          style={{ marginLeft: '1rem' }}
                          className={``}
                          href={'#'}
                        >
                          <Image src={trash} alt="Delete" width={16} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>123456712345</td>
                    <td>11/11/23</td>
                    <td>
                      <div className={`${styles.tableStatuspending}`}>
                        Pending
                      </div>
                    </td>
                    <td>
                      <div>
                        <Link className={``} href={'#'}>
                          <Image src={eye} alt="View" width={16} />
                        </Link>
                        <Link
                          style={{ marginLeft: '1rem' }}
                          className={``}
                          href={'#'}
                        >
                          <Image src={trash} alt="Delete" width={16} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>123456712345</td>
                    <td>11/11/23</td>
                    <td>
                      <div className={`${styles.tableStatusfailed}`}>
                        Failed
                      </div>
                    </td>
                    <td>
                      <div>
                        <Link className={``} href={'#'}>
                          <Image src={eye} alt="View" width={16} />
                        </Link>
                        <Link
                          style={{ marginLeft: '1rem' }}
                          className={``}
                          href={''}
                        >
                          <Image src={trash} alt="Delete" width={16} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td>123456712345</td>
                    <td>11/11/23</td>
                    <td>
                      <div className={`${styles.tableStatuspaid}`}> Paid</div>
                    </td>
                    <td>
                      <div>
                        <Link className={``} href={'#'}>
                          <Image src={eye} alt="View" width={16} />
                        </Link>
                        <Link
                          style={{ marginLeft: '1rem' }}
                          className={``}
                          href={'#'}
                        >
                          <Image src={trash} alt="Delete" width={16} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                </tbody>
              </Table>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  )
}
export default MemberShip
