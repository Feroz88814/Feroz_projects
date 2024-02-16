import axios from 'axios'
import React from 'react'
import { base_url } from '../api/base'
import Banner from '../../Components/Home/Banner'
import BuildPortfolio from '../../Components/Executive/Porfolio'
import YourData from '../../Components/Home/YourData'
import Slider from '../../Components/Slider'
import FAQ from '../../Components/Executive/FAQ'
import ExecCheckMembership from '../../Components/Executive/checkMemb'

const Executives = ({ data, error }: any) => {
  console.log('raj', data, error)
  return (
    <div>
      <Banner
        Bannervideo={true}
        videoUrl="video/executive.mp4"
        bannerText={data?.banner?.heading}
        bannerDescription={data?.banner?.subText}
        buttonText={data?.banner?.ctaText}
      />
      <BuildPortfolio
        heading={data.dashboard.heading}
        subHeading={data.dashboard.subText}
        sideMenu={data.dashboard.cards}
        videoUrl="video/dashboard/Executive.mp4"
      />
      <YourData heading={data.hero.heading} subText={data.hero.subText} />
      <ExecCheckMembership heading={data.hero.heroText} />
      <Slider cards={data.leadership.posts} />
      <FAQ
        joinText={data.ctaBlock.title}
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
