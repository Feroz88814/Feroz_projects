import React, { useEffect } from 'react'
import { base_url } from './api/base'
import axios from 'axios'
import Banner from '../Components/Home/Banner'
import PlatformCeo from '../Components/Companies/PlatformCeo'
import YourData from '../Components/Home/YourData'
import FAQ from '../Components/Executive/FAQ'
import Slider from '../Components/Slider'
import BuildbestTeam from '../Components/Companies/BuildbestTeam'
import { CommonContext } from '../Components/Common/GlobalContext'
import Head from 'next/head'
import BenchmarkSalary from '../Components/Home/BenchmarkSalary'
import { useRouter } from 'next/router'
// import GalleryComponent from '../Components/Common/ScrollSticky'

const Companies = ({ data, error }: any) => {
  const { userLoggedIn,userDetails} = React.useContext(CommonContext)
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
        <title>Actualized | Companies</title>
      </Head>
      <Banner
        Bannervideo={true}
        videoUrl="video/executive12.mp4"
        bannerText={data?.banner?.heading}
        bannerDescription={data.banner.subText}
        // buttonText={
        //   userLoggedIn ? 'My Dashboard' : data?.banner?.cta.company.text
        // }
        buttonText2={!userLoggedIn && data?.banner?.cta.acquire.text}
        buttonURL={data?.banner?.cta.company.url}
        buttonURL2={data?.banner?.cta.acquire.url}
        comparisonButton={data?.banner?.ctaNew.text}
        comparisonURL={data?.banner?.ctaNew.link}
      />
      <PlatformCeo heading={data.intro.heading} subText={data.intro.content} />
      <BuildbestTeam
        heading={data.dashboard.heading}
        buttonText={!userLoggedIn && data.dashboard.cta.company.text}
        buttonText2={!userLoggedIn && data.dashboard.cta.acquire.text}
        videoUrl="video/companies.mp4"
        contentData={data.dashboard.content}
        buttonURL={data.dashboard.cta.company.url}
        buttonURL2={data.dashboard.cta.acquire.url}
      />
      {/* <GalleryComponent /> */}

      <YourData
        className="act-secondary"
        heading={data.hero.heading}
        subText={data.hero.content}
      />
      <BenchmarkSalary
         heading={data.card_with_image_and_button.heading}
        subText={data.card_with_image_and_button.content}
        buttonText={data.card_with_image_and_button.ctaTxt}
        // buttonURL={data.card_with_image_and_button.ctaLink}
              buttonURL={
          userLoggedIn
            ? `/${
                userDetails?.company_id
                  ? 'companieslite'
                  : 'companieslite'
              }/salarycomparison`
            : data.card_with_image_and_button.ctaLink
        }
        imgPATH={data.card_with_image_and_button.image}
      />
      <Slider
        sliderHeading={data.industryPersp.heading}
        cards={data.industryPersp.cards}
      />
      <FAQ
        faqTitle={data.faq.heading}
        faqSubText={data.faq.subText}
        faqs={data.faq.posts}
      />
    </>
  )
}

export default Companies

export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/companies`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
