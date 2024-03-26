import React from 'react'
import { AppProps } from 'next/app' // Import AppProps from next/app
import { Epilogue } from 'next/font/google'
import { Layout } from '../Components/Layouts'
import { useRouter } from 'next/router'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/main.scss'
import Head from 'next/head'
import GlobalContext from '../Components/Common/GlobalContext'

const epilogue = Epilogue({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--Epilogue-font',
})

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  const {} = useRouter()
  //temporary code
  React.useEffect(() => {
    if (typeof window !== 'undefined') {
      const userDetails: any = localStorage.getItem('userDetails')
      if (userDetails === 'undefined') {
        localStorage.removeItem('userDetails')
      }
    }
  }, [])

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
