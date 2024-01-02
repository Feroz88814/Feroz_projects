import axios from 'axios'
import React from 'react'
import { base_url } from '../api/base'
import Banner from '../../Components/Home/Banner'
import BuildPortfolio from '../../Components/Executive/Porfolio'
import YourData from '../../Components/Home/YourData'
import Slider from '../../Components/Slider'
import FAQ from '../../Components/Executive/FAQ'

const Executives = ({ data, error }: any) => {
  console.log('raj', data, error)
  return (
    <div>
      <Banner
        videoUrl="video/bannervideo.mp4"
        bannerText={data?.banner?.heading}
        bannerDescription={data?.banner?.subText}
      />
      <BuildPortfolio />
      <YourData />
      <Slider />
      <FAQ />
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
