import Head from 'next/head'
import Banner from '../Components/Home/Banner'
import Slider from '../Components/Slider'
import ActualizedDashboard from '../Components/Home/Dashboard'
import LeadershipHub from '../Components/Home/LeadershipHub'
import YourData from '../Components/Home/YourData'
import SuiteLeaders from '../Components/Home/Suiteleaders'
import { base_url } from './api/base'
import axios from 'axios'
import React, { useEffect } from 'react'
import { CommonContext } from '../Components/Common/GlobalContext'
import PersonalizedComparison from '../Components/Home/PersonalizedComparison'
import { useRouter } from 'next/router'

export default function Home({ data, error }: any) {
  const { userLoggedIn, userDetails } = React.useContext(CommonContext)
      const router = useRouter()
useEffect(() => {
  if (router.pathname) {
    const cleanPath = router.pathname.replace(/^\/+/, ""); 
    localStorage.setItem("pathName", cleanPath);
  }
}, [router.pathname]);
  if (error) {
    return (
      <h1 className="text-center w-100 h-100 my-5">
        something went wrong please refresh the page
      </h1>
    )
  }

  return (
    <>
      <Head>
        <title>Welcome to Actualized</title>
        <meta
          name="title"
          property="og:title"
          content="Actualized.ai - An exclusive platform for C-Suite leaders"
        />
        <meta
          name="Keywords"
          content="C-Suite leaders, CEOs, C-Suite Executives, C-Suite Successors, Acquire C-suite talent, Leadership hiring"
        />
        <meta
          name="Description"
          content="An exclusive platform for CEOs, C-Suite Executives and C-Suite Successors."
        />
        <meta
          property="og:site_name"
          content="Actualized.ai - Actualized - An exclusive platform for C-Suite leaders"
        />
        <meta property="og:type" content="website" />

        <meta
          property="og:description"
          content="An exclusive platform for CEOs, C-Suite Executives and C-Suite Successors."
        />
        <meta property="og:url" content="https://actualized.ai/" />
        <meta
          property="og:image"
          content="https://actualized-uat-cms.irepo.in/wp-content/uploads/2024/07/actualized-logo.png"
        />
        <meta
          property="og:image:secure_url"
          content="https://actualized-uat-cms.irepo.in/wp-content/uploads/2024/07/actualized-logo.png"
        />
        <meta property="og:image:width" content="136" />
        <meta property="og:image:height" content="136" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Banner
        videoUrl={`./api/proxy-video?videoUrl=${encodeURIComponent(
          data?.banner?.image?.url,
        )}`}
        Bannervideo={true}
        bannerText={data?.banner?.heading}
        bannerDescription={data?.banner?.subHeading}
        buttonText={userLoggedIn ? 'My Dashboard' : data?.banner?.cta.text}
        comparisonButton={data?.banner?.ctaNew.text}
        comparisonURL={data?.banner?.ctaNew.link}
        buttonURL={
          userLoggedIn
            ? `/${
                userDetails?.company_id
                  ? 'companieslite'
                  : 'executive-dashboard'
              }/dashboard`
            : data?.banner?.cta.link
        }
      />
      <LeadershipHub
        heading={data.intro.heading}
        subText={data.intro.content}
      />
      <ActualizedDashboard
        heading={data.dashboard.heading}
        subText={data.dashboard.image}
        tabs={data.dashboard.tabs}
        videoUrl={(url: any) =>
          `./api/proxy-video?videoUrl=${encodeURIComponent(url)}`
        }
      />
      <YourData heading={data.hero.title} subText={data.hero.subText} />
      <PersonalizedComparison
        heading={data.card_with_image_and_button.heading}
        subText={data.card_with_image_and_button.content}
        buttonText={data.card_with_image_and_button.ctaTxt}
        // buttonURL={data.card_with_image_and_button.ctaLink}
           buttonURL={
          userLoggedIn
            ? `/${
                userDetails?.company_id
                  ? 'companieslite'
                  : 'executive-dashboard'
              }/salarycomparison`
            : data.card_with_image_and_button.ctaLink
        }
        imgPATH={data.card_with_image_and_button.image?.url}
      />
      <SuiteLeaders
        headingFirst={data.hero.heading}
        headingLast={data.hero.headingTwo}
        dynamicTexts={data.hero.headingTextSlider}
        buttonText={userLoggedIn ? 'My Dashboard' : data.hero.ctaText}
        url={
          userLoggedIn
            ? `/${
                userDetails?.company_id
                  ? 'companieslite'
                  : 'executive-dashboard'
              }/dashboard`
            : data.hero.ctaLink || '#'
        }
      />
      <Slider
        sliderHeading={data.leaderShipHub.heading}
        cards={data.leaderShipHub.leaderShipPost}
      />
    </>
  )
}
export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/home`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
