// components/Header.tsx
import React, { useState, useEffect } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import styles from "./header.module.scss";
import Image from "next/image";
import logoImg from "../../../../public/images/svg/brandlogo.svg";
import { useRouter } from "next/router";

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const router = useRouter();
  const videoLessPages = ["/terms-conditions"];
  useEffect(() => {
    const handleScroll = () => {
      // const scrollOffset = 10;
      const currentScrollPos = window.scrollY;
      setIsScrolled(currentScrollPos > 0 && currentScrollPos > prevScrollPos);
      setPrevScrollPos(currentScrollPos);
    };
    // Attach the scroll event listener
    window.addEventListener("scroll", handleScroll);
    // Detach the scroll event listener on component unmount
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [prevScrollPos]);
  return (
    <header>
      <Navbar
        expand="md"
        className={`${styles.header} ${
          isScrolled || videoLessPages.includes(router.pathname)
            ? styles.scrolled
            : "nav-up"
        }`}
      >
        <Container>
          <Navbar.Brand href="/">
            <Image className={styles.act_brandlogo} src={logoImg} alt="My SVG Image" width={185} height={44} />
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
            >
              <path
                d="M3 12H21M3 6H21M3 18H15"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>

          </Navbar.Toggle>
          <Navbar.Collapse id="responsive-navbar-nav">
            <Nav className={`${styles.act_navlist} mx-auto`}>
              <Nav.Link className={styles.act_navlink} href="#executives">
                Executives
              </Nav.Link>
              <Nav.Link className={styles.act_navlink} href="#companies">
                Companies
              </Nav.Link>
              <Nav.Link className={styles.act_navlink} href="#boards">
                Boards
              </Nav.Link>
            </Nav>
            <Button
              className={`${styles.act_navbtn} act-btn act-btn--default act-btn--sm`}
            >
              Login
            </Button>
          </Navbar.Collapse>
        </Container>
      </Navbar>
    </header>
  );
};

export default Header;
