import React from 'react'
import { AppProps } from 'next/app' // Import AppProps from next/app
import { Epilogue } from 'next/font/google'
import { Layout } from '../Components/Layouts'
import { useRouter } from 'next/router'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../styles/main.scss'
import Head from 'next/head'
// import Modal from 'react-modal';


const epilogue = Epilogue({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  variable: '--Epilogue-font',
})

// pathname

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  const {} = useRouter()
  return (
    <main className={`${epilogue.className}`} is="root">
      <Head>
        <title>Actualized</title>
        <meta name="description" content="Actualised" />
        <link rel="icon" href="/blueLogo.svg" />
      </Head>
      <Layout>
          <Component {...pageProps} />
      </Layout>
    </main>
  )
}

export default MyApp
