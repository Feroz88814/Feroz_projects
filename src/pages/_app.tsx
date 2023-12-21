import React from "react";
import { AppProps } from "next/app"; // Import AppProps from next/app
import { Heebo } from "next/font/google";
import { Layout } from "../Components/Layouts";
import "../styles/main.scss";


const heebo = Heebo({
  subsets: ["latin"],
  weight: ["300", "400", "500", "800", "900"],
  variable: "--heebo-font",
});

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  return (
    <main className={`${heebo.className} sit-maincontainer`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </main>
  );
};

export default MyApp;
