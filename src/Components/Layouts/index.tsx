// import dynamic from "next/dynamic";
import { useRouter } from "next/router";
import React, { ReactNode, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
// const Header = dynamic(() => import("./Header"));
// const NavBar = dynamic(() => import("./NavBar"));
import styles from "../Layouts/Header/header.module.scss";
import { Button } from "react-bootstrap";
interface Props {
  children?: ReactNode;
  sessions?: any;
}

export const Layout = ({ children }: Props) => {
  const router = useRouter();

  const [isHover, setIsHover] = useState(false);
  const path = router.pathname;
  return (
    <>
      <div className={styles.head_component}>
        <Header />
        <div className={styles.main}>
          <h1>
            <span>Leadership.</span>
          </h1>
          <h1 className="txt-highlight">Delivered by data</h1>
          <p>
            An exclusive platform for CEOs, C-Suite Executives and C-Suite
            Successors.
          </p>
          <Button className='act-btn act-btn--default act-btn--sm'>Check Membership</Button>

        </div>
      </div>
      <div className="main-wrapper">{children}</div>
      <Footer />
    </>
  );
};
