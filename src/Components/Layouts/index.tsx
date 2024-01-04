// import dynamic from "next/dynamic";
// import { useRouter } from "next/router";
import React, { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
// const Header = dynamic(() => import("./Header"));
// const NavBar = dynamic(() => import("./NavBar"));
// import styles from "../Layouts/Header/header.module.scss";
// import { Button } from "react-bootstrap";
interface Props {
  children?: ReactNode;
  sessions?: any;
}

export const Layout = ({ children }: Props) => {
  // const router = useRouter();

  // const [isHover, setIsHover] = useState(false);
  // const path = router.pathname;
  return (
    <>
      <Header />
      <div className="main-wrapper">{children}</div>
      <Footer />
    </>
  );
};
