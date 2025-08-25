import React, { useEffect, useState } from 'react'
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
import { isuserLoggedIn } from '../Components/Common/Methods'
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
  const [pageTitle, setPageTitle] = useState('Actualized')
  // Initialize Google Analytics with your Tracking ID
  ReactGA.initialize('G-PX77MQQSG9')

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
  useEffect(() => {
    if (!pathname) return

    const pathSegments = pathname.split('/').filter(Boolean)
    const lastSegment = pathSegments[pathSegments.length - 1] || ''
    let titlePart = 'Actualized'

    if (!isuserLoggedIn()) {
      // If not logged in, show based on path like `/registration`, `/createpassword`, etc.
      if (lastSegment) {
        titlePart = lastSegment
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (char) => char.toUpperCase())
      }
    } else {
      // Logged-in users should also get the path-based title, just like in `handleNextStep`
      if (
        pathname.includes('/registration/createAccount') ||
        pathname.includes('/registration/allSet')
      ) {
        titlePart = lastSegment
          .replace(/-/g, ' ')
          .replace(/\b\w/g, (char) => char.toUpperCase())
      }
    }

    setPageTitle(
      `${titlePart !== 'Actualized' ? `${titlePart}` : 'Actualized'}`,
    )
  }, [pathname])

  return (
    <main className={`${epilogue.className}`}>
      <Head>
        <title>{pageTitle}</title>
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
