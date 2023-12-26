// components/Header.tsx
import React, { useState, useEffect } from 'react';
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import styles from "./header.module.scss";

import Image from 'next/image';
import logoImg from "../../../../public/images/svg/brandlogo.svg"

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollOffset = 10;
      const currentScrollPos = window.scrollY;
      setIsScrolled(currentScrollPos > scrollOffset);
    };

    // Attach the scroll event listener
    window.addEventListener('scroll', handleScroll);

    // Detach the scroll event listener on component unmount
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);
  return (
    <header>
        <Navbar className={`${styles.header} ${isScrolled ? styles.scrolled : ''}`}>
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
                <Nav.Link className={styles.act_navlink} href="#executives">Executives</Nav.Link>
                <Nav.Link className={styles.act_navlink} href="#companies">Companies</Nav.Link>
                <Nav.Link className={styles.act_navlink} href="#boards">Boards</Nav.Link>
              </Nav>
            </Navbar.Collapse>
            <Button className={`${styles.act_navbtn} act-btn act-btn--default act-btn--sm`}>Login</Button>
          </Container>
        </Navbar>
    </header>
  );
};

export default Header;
