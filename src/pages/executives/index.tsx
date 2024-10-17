import axios from 'axios'
import React from 'react'
import { base_url } from '../api/base'
import Banner from '../../Components/Home/Banner'
import BuildPortfolio from '../../Components/Executive/Porfolio'
import YourData from '../../Components/Home/YourData'
import Slider from '../../Components/Slider'
import FAQ from '../../Components/Executive/FAQ'
import ExecCheckMembership from '../../Components/Executive/checkMemb'
import { CommonContext } from '../../Components/Common/GlobalContext'
import Head from 'next/head'

const Executives = ({ data, error }: any) => {
  const { userLoggedIn } = React.useContext(CommonContext)

  if (error) {
    return (
      <h1 className="text-center w-100 h-100 my-5">
        something went wrong please refresh the page
      </h1>
    )
  }

  return (
    <div>
      <Head>
        <title>Actualized | Executives</title>
      </Head>
      <Banner
        Bannervideo={true}
        videoUrl="video/executive.mp4"
        // videoUrl={data?.banner?.image.url}
        bannerText={data?.banner?.heading}
        bannerDescription={data?.banner?.subText}
        buttonText={!userLoggedIn && data?.banner?.ctaText}
        buttonURL={data?.banner?.ctaLink}
      />
      <BuildPortfolio
        heading={data.dashboard.heading}
        subHeading={data.dashboard.subText}
        sideMenu={data.dashboard.cards}
        videoUrl="video/dashboard/Executive.mp4"
        buttonText={!userLoggedIn && data.dashboard.cta.text}
        buttonURL={data.dashboard.cta.link}
      />
      <YourData
        className="act-secondary"
        heading={data.hero.heading}
        subText={data.hero.subText}
      />
      <ExecCheckMembership
        heading={data.hero.heroText}
        button={!userLoggedIn && data.hero.cta}
      />
      <Slider
        sliderHeading={data.leadership.heading}
        cards={data.leadership.posts}
      />

      <FAQ
        joinText={data.ctaBlock}
        faqTitle={data.faq.heading}
        faqSubText={data.faq.subText}
        faqs={data.faq.posts}
      />
    </div>
  )
}

export default Executives
export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/executive`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
