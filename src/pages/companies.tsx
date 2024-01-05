import React from 'react'
import Banner from '../Components/Home/Banner';
import PlatformCeo from '../Components/Companies/PlatformCeo';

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
        subText={"hello"} 
      />
    </>
  )
}

export default Companies

