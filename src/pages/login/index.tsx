/* eslint-disable @next/next/no-img-element */
import React from 'react';
import { Container, Row, Col, Form, Button } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import styles from './Login.module.scss'; // You can create a CSS module for styling

const Login = () => {
  const handleLogin = (e: { preventDefault: () => void; }) => {
    e.preventDefault();
    // Add your login logic here
  };

  return (
    <div>
        <Container className={styles.loginContainer}>
            <Row>
                {/* Left Image */}
                <Col sm={12} md={6} className={styles.imageContainer}>
                <img
                    src="https://placekitten.com/600/800" // Replace with your image source
                    alt="Login Image"
                    className={styles.loginImage}
                />
                </Col>

                {/* Right Side: Login Form */}
                <Col sm={12} md={6} className={styles.formContainer}>
                <Form onSubmit={handleLogin} className={styles.loginForm}>
                    <h2 className={styles.formHeading}>Login</h2>
                    <Form.Group controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" required />
                    </Form.Group>

                    <Form.Group controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password" required />
                    </Form.Group>

                    <Button variant="primary" type="submit" className={styles.loginButton}>
                    Login
                    </Button>
                </Form>
                </Col>
            </Row>
        </Container>
    </div>
  );
};

export default Login;
