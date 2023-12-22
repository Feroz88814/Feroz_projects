// components/Header.tsx
import React from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import styles from "./header.module.scss";

import Image from 'next/image';
import logoImg from "../../../../public/images/svg/brandlogo.svg"

const Header: React.FC = () => {
  return (
    <header>
        <Navbar className="bg-body-tertiary mb-3">
          <Container>
            <Navbar.Brand href="#">
            <Image
              src={logoImg}
              alt="My SVG Image"
              width={185}
              height={44}
            />
            </Navbar.Brand>
            <Navbar.Collapse id="responsive-navbar-nav">
              <Nav className={`${styles.act_navlist} mx-auto`}>
                <Nav.Link href="#executives">Executives</Nav.Link>
                <Nav.Link href="#companies">Companies</Nav.Link>
                <Nav.Link href="#boards">Boards</Nav.Link>
              </Nav>
            </Navbar.Collapse>
            <Button className='act-btn act-btn--default act-btn--sm'>Login</Button>
          </Container>
        </Navbar>
    </header>
  );
};

export default Header;
