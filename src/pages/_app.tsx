import React from 'react'
import { AppProps } from 'next/app' 
import { Epilogue } from 'next/font/google'
import { Layout } from '../Components/Layouts'
import { useRouter } from 'next/router'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/main.scss'
import Head from 'next/head'
import GlobalContext from '../Components/Common/GlobalContext'
import bowser from 'bowser'; 
const epilogue = Epilogue({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--Epilogue-font',
})

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      if (userDetails === 'undefined') {
        localStorage.removeItem('userDetails')
      }
    }
  }, [])
  const router = useRouter();
  React.useEffect(() => {
  
    const utmMatch = router.asPath.match(/utm_value=([^&]*)/);
const utmValue = utmMatch ? utmMatch[1] : null;

    const gt= router.query;
    console.log(gt, "fffffffffffffffffff")
    console.log("utm_value:", utmValue);

    if (utmValue) {
      fetch('https://api.ipify.org?format=json')
        .then((response) => response.json())
        .then((data) => {
          const ipAddress = data.ip;
          const browser = bowser.getParser(window.navigator.userAgent);
          const browserName = browser.getBrowserName();

          fetch(`${process.env.NEXT_PUBLIC_base_url_app}/user-access-log/create-user-access-log`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              utm_source: 'Referal Link',
              utm_value: utmValue,
              ip_address: ipAddress,
              browser: browserName,
              user_id: null,
              page: 'landing_page',
            }),
          })
            .then((response) => {
              if (!response.ok) {
                throw new Error('Network response was not ok');
              }
              return response.json();
            })
            .then((data) => {
              console.log('Successddddddddddddd:', data);
            })
            .catch((error) => {
              console.error('Error:', error);
            });
        })
        .catch((error) => {
          console.error('Error fetching IP address:', error);
        });
    } else {
      fetch('https://api.ipify.org?format=json')
        .then((response) => response.json())
        .then((data) => {
          const ipAddress = data.ip;
          const browser = bowser.getParser(window.navigator.userAgent);
          const browserName = browser.getBrowserName();

          fetch(`${process.env.NEXT_PUBLIC_base_url_app}/user-access-log/create-user-access-log`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              utm_source: 'Referal Link',
              utm_value: null,
              ip_address: ipAddress,
              browser: browserName,
              user_id: null,
              page: 'landing_page',
            }),
          })
            .then((response) => {
              if (!response.ok) {
                throw new Error('Network response was not ok');
              }
              return response.json();
            })
            .then((data) => {
              console.log('Successoooooooooooo:', data);
            })
            .catch((error) => {
              console.error('Error:', error);
            });
        })
        .catch((error) => {
          console.error('Error fetching IP address:', error);
        });
    }
  }, [router.query.utm_value]);

  return (
    <main className={`${epilogue.className}`}>
      <Head>
        <title>Actualized</title>
        <meta name="description" content="Actualised" />
        <link rel="icon" href="/blueLogo.svg" />
      </Head>
      <GlobalContext>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </GlobalContext>
    </main>
  )
}

export default MyApp







