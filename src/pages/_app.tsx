import React from "react";
import { AppProps } from "next/app"; // Import AppProps from next/app
import { Epilogue } from "next/font/google";
import { Layout } from "../Components/Layouts";
import { useRouter } from "next/router";
import 'bootstrap/dist/css/bootstrap.min.css';
import "../styles/main.scss";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--heebo-font",
});

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  const { pathname } = useRouter();
  return (
    <main className={`${epilogue.className} sit-maincontainer`}>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </main>
  );
};

export default MyApp;
