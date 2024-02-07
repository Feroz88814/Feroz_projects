import React from 'react'
import { Card, Container, Tab, Nav } from 'react-bootstrap'
import PersonalInfo from './PersonalInfo'
import CompanyInfo from './CompanyInfo'

const MyAccountCompanies = () => {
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
    <div>
      <Container>
        <Tab.Container id="myaccount" defaultActiveKey="personal">
          <Card className="p-4">
            <h1 className="h2 fw-semibold fs-32">
              {myaccount?.personalInfo.firstname +
                ' ' +
                myaccount?.personalInfo.lastname +
                "'s Account"}{' '}
            </h1>
            {/* <Tabs className="myaccount_tabs">
            <Tab eventKey="personal" title="Personal Information">
              <Card.Body>This is some text within a card body.</Card.Body>
            </Tab>
            <Tab eventKey="company" title="Company Information">
              <Card.Body>This is some text within a card body. cvvcv</Card.Body>
            </Tab>
            <Tab eventKey="security" title="Security">
              <Card.Body>This is some text within a card body. cvvcv</Card.Body>
            </Tab>
            <Tab eventKey="membership" title="Membership Details">
              <Card.Body>This is some text within a card body. cvvcv</Card.Body>
            </Tab>
            <Tab eventKey="preferences" title="Communications Preferences">
              <Card.Body>This is some text within a card body. cvvcv</Card.Body>
            </Tab>
          </Tabs> */}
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
              <Card className="mt-4">
                <Card.Body>This is some text within a card body.</Card.Body>
              </Card>
            </Tab.Pane>
            <Tab.Pane eventKey="membership">
              <Card className="mt-4">
                <Card.Body>This is some text within a card body.</Card.Body>
              </Card>
            </Tab.Pane>
            <Tab.Pane eventKey="preferences">
              <Card className="mt-4">
                <Card.Body>This is some text within a card body.</Card.Body>
              </Card>
            </Tab.Pane>
          </Tab.Content>
        </Tab.Container>
      </Container>
    </div>
  )
}
export default MyAccountCompanies
