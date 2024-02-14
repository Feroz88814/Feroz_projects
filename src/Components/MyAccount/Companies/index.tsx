import React, { ReactNode, lazy } from 'react'
import { Card, Tab, Nav } from 'react-bootstrap'
import { useRemoveBodyBorder } from '../../Common/Methods'
import NavbarCustom from '../../DashboardLayout/navbarCustom'
import SideNavigation from '../../DashboardLayout/SideNavigation'
import dashboardStyle from '../../DashboardLayout/dashboardLayout.module.scss'
import myacccountStyle from '../Myaccount.module.scss'

const PersonalInfo = lazy(() => import('./PersonalInfo'))
const CompanyInfo = lazy(() => import('./CompanyInfo'))
const SecurityInfo = lazy(() => import('./Security'))
const MemberShip = lazy(() => import('./MemberShip'))
const CommunicationsPref = lazy(() => import('./CommunicationPref'))

interface DashboardLayoutProps {
  children?: ReactNode
}

interface NavbarCustomProps {
  authorName: string
  authorDesignation: string
}

const authorName = 'John Doe'
const authorDesignation = 'Chief Executive Officer'

const MyAccountCompanies: React.FC<DashboardLayoutProps> = () => {
  useRemoveBodyBorder()

  const navbarCustomProps: NavbarCustomProps = {
    authorName,
    authorDesignation,
  }
  const myaccount = {
    personalInfo: {
      firstname: 'Christie',
      lastname: 'Rose',
      roles: 'Chief Exectutive Officer',
      phone: '9899898989',
      email: 'christie.rose@gmail.com',
    },
    companyInfo: {
      orgName: 'Sheldon',
      location: 'Buffalo, New York',
      type_of_business: 'Public',
      industry: 'Software and Services',
      url: 'www.tesla.com',
      about: 'About us..',
    },
  }

  return (
    <div className={dashboardStyle.act_dashboardwraper}>
      <NavbarCustom {...navbarCustomProps} />
      <SideNavigation />
      <div
        className={`${dashboardStyle.act_dashboard_contentpage} act-sideexpand ${myacccountStyle.main_layout}`}
      >
        <div className={`${myacccountStyle.inner_layout}`}>
          <Tab.Container id="myaccount" defaultActiveKey="personal">
            <Card className="p-4 pb-0">
              <h1 className="h2 fw-semibold fs-32">
                {myaccount?.personalInfo.firstname +
                  ' ' +
                  myaccount?.personalInfo.lastname +
                  "'s Account"}{' '}
              </h1>
              <Nav variant="underline" className="myaccount_tabs">
                <Nav.Item>
                  <Nav.Link eventKey="personal">Personal Information</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="company">Company Information</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="security">Security</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="membership">Membership Details</Nav.Link>
                </Nav.Item>
                <Nav.Item>
                  <Nav.Link eventKey="preferences">
                    Communications Preferences
                  </Nav.Link>
                </Nav.Item>
              </Nav>
            </Card>

            <Tab.Content>
              <Tab.Pane eventKey="personal">
                <PersonalInfo data={myaccount?.personalInfo} />
              </Tab.Pane>
              <Tab.Pane eventKey="company">
                <CompanyInfo companydata={myaccount?.companyInfo} />
              </Tab.Pane>
              <Tab.Pane eventKey="security">
                <SecurityInfo companydata={myaccount?.companyInfo} />
              </Tab.Pane>
              <Tab.Pane eventKey="membership">
                <MemberShip companydata={myaccount?.companyInfo} />
              </Tab.Pane>
              <Tab.Pane eventKey="preferences">
                <CommunicationsPref companydata={myaccount?.companyInfo} />
              </Tab.Pane>
            </Tab.Content>
          </Tab.Container>
        </div>
      </div>
    </div>
  )
}

export default MyAccountCompanies
