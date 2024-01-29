import React from "react";
import { AppProps } from "next/app"; // Import AppProps from next/app
import { Epilogue } from "next/font/google";
import { Layout } from "../Components/Layouts";
import { useRouter } from "next/router";
import {GlobalStateProvider} from "../GlobalStateContext/GlobalStateContext"
import 'bootstrap/dist/css/bootstrap.min.css';
import "../styles/main.scss";

const epilogue = Epilogue({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--Epilogue-font",
});

// pathname

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  const {  } = useRouter();
  return (
    <main className={`${epilogue.className}`}>
        <GlobalStateProvider>
          <Layout>
            <Component {...pageProps} />
          </Layout>
        </GlobalStateProvider>
      </main>
  );
};

export default MyApp;
