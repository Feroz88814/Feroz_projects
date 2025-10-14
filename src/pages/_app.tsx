import React, { useEffect } from 'react'
import { AppProps } from 'next/app'
import { Epilogue } from 'next/font/google'
import { Layout } from '../Components/Layouts'
import { useRouter } from 'next/router'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/main.scss'
import Head from 'next/head'
import GlobalContext from '../Components/Common/GlobalContext'
import ReactGA from 'react-ga4'
import { Provider,  useSelector } from 'react-redux'
import { createAccessLogs } from './api/onboarding'
import { usePathname } from 'next/navigation'
import { store, RootState } from '../stores/slices/configureStore'

const epilogue = Epilogue({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--Epilogue-font',
})

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  return (
    <Provider store={store}>
      <AppContent Component={Component} pageProps={pageProps} />
    </Provider>
  )
}

const AppContent = ({ Component, pageProps }: any) => {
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
  const title = useSelector((state: RootState) => state.buildprofile.title)

  //dev
  ReactGA.initialize('G-PX77MQQSG9')
  //prod
  //  ReactGA.initialize('G-SDT0RD04VJ')

  useEffect(() => {
    if (!pathname) return
    const pagePath = title ? `${pathname}/${title}` : pathname
    ReactGA.send({ hitType: 'pageview', page: pagePath })
    console.log("--title2--",pagePath)
  }, [pathname, title])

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
