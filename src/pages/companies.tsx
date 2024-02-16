import React from 'react'
import { base_url } from './api/base'
import axios from 'axios'
import Banner from '../Components/Home/Banner'
import PlatformCeo from '../Components/Companies/PlatformCeo'
import YourData from '../Components/Home/YourData'
import FAQ from '../Components/Executive/FAQ'
import Slider from '../Components/Slider'
import BuildbestTeam from '../Components/Companies/BuildbestTeam'
// import GalleryComponent from '../Components/Common/ScrollSticky'

const Companies = ({ data, error }: any) => {
  console.log('raj', data, error)
  const contentData = [
    {
      title1: 'Real-time',
      title2: 'Benchmarking',
      description:
        'Benchmark your team’s performance, price, and demographics against the market',
    },
    {
      title1: 'The modern',
      title2: 'way to hire',
      description:
        'Access the full market for the C-suite talent, based on real performance and price data.',
    },
    {
      title1: 'Create an ‘Always-ready’',
      title2: 'Successor Bench',
      description:
        'Identify and engage with future C-suite talent in the market. Build your brand.',
    },
    // Add more items as needed
  ]
  return (
    <>
      <Banner
        Bannervideo={true}
        videoUrl="video/executive12.mp4"
        bannerText={data?.banner?.heading}
        bannerDescription={data.banner.subText}
        buttonText={data?.banner?.cta.company.text}
        buttonText2={data?.banner?.cta.acquire.text}
        buttonURL={data?.banner?.cta.company.url}
        buttonURL2={data?.banner?.cta.acquire.url}
      />
      <PlatformCeo heading={data.intro.heading} subText={data.intro.content} />
      <BuildbestTeam
        heading={data.dashboard.heading}
        buttonText={data.dashboard.cta.company.text}
        buttonText2={data.dashboard.cta.acquire.text}
        contentData={contentData}
      />
      {/* <GalleryComponent /> */}

      <YourData heading={data.hero.heading} subText={data.hero.content} />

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
