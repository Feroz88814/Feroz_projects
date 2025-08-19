import React from 'react'
import { AppProps } from 'next/app'
import { Epilogue } from 'next/font/google'
import { Layout } from '../Components/Layouts'
import { useRouter } from 'next/router'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/main.scss'
import Head from 'next/head'
import GlobalContext from '../Components/Common/GlobalContext'
import ReactGA from 'react-ga4'

import { createAccessLogs } from './api/onboarding'
import { usePathname } from 'next/navigation'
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
  const router = useRouter()
  const pathname = usePathname()

  // Initialize Google Analytics with your Tracking ID
  //DEV
  //ReactGA.initialize('G-C10810Z7SY')
  //PROD
  ReactGA.initialize('G-SDT0RD04VJ')
  

  React.useEffect(() => {
    ReactGA.send({ hitType: 'pageview', page: pathname })
  }, [pathname])

  React.useEffect(() => {
    const utmMatch = router.asPath.match(/utm_value=([^&]*)/)
    const utmValue = utmMatch ? utmMatch[1] : null
    const reqBody = {
      utm_value: utmValue,
      page: pathname,
    }
    createAccessLogs(reqBody)
  }, [pathname, router.asPath, router.query])

  return (
    <main className={`${epilogue.className}`}>
      <Head>
        <title>Actualized</title>
        <meta name="description" content="Actualized" />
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
