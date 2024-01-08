import React from 'react'
import { base_url } from './api/base';
import axios from 'axios';
import Banner from '../Components/Home/Banner';
import PlatformCeo from '../Components/Companies/PlatformCeo';
import YourData from '../Components/Home/YourData';
import FAQ from '../Components/Executive/FAQ';
import Slider from '../Components/Slider';
import BuildbestTeam from '../Components/Companies/BuildbestTeam';

const Companies = ({ data, error }: any) => {

  console.log('raj', data, error)
  return (
    <>
      <Banner
        videoUrl="video/executive.mp4"
        bannerText="<span>Your leadership team.</span> <span>Delivered by data.</span>"
        bannerDescription="Acquire C-suite talent.Maintain a live succession bench. Benchmark pay and performance of your leadership team."
        buttonText="Build Your Company’s Profile"
      />
      <PlatformCeo 
        heading={"<span>An exclusive </span><span>platform for CEOs</span>"}
        subText={"<p>Leadership hiring <span>should not take so long.</span></p> <p>Leadership hiring <span>should not take so long.</span></p> <p>Executive pay <span>should not be so contentious</span></p> <p>Succession Plans <span>should work.</span></p>"} 
      />
      <BuildbestTeam  heading="<span>Follow the data.</span> <span>Build your best team.</span>" />

       <YourData heading={"Your data is yours alone"} subText={"<p>Actualized will <span>never share your data</span> without your consent.</p><p>Actualized is not a social platform, but <span>an exclusive place</span> for its members.</p><p>Actualized will <span> is not available</span> for any marketing or promotional activity.</p>"}/>
       
       <Slider sliderHeading="Industry Perspectives" cards={data.leadership.posts} />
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
    const response = await axios.post(`${base_url}/executive`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
