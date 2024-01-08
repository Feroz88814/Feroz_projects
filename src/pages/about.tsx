import React from 'react'
import Leaders from '../Components/About/Leaders/Leaders'
import Journey from '../Components/About/YourJourney/Journey'
import LeadershipHub from '../Components/Home/LeadershipHub'
import Banner from '../Components/Home/Banner'
import bannerfig from '../../public/images/About/banner.jpg' 

function about() {
  return (
    <>
      <Banner
        Bannervideo= {false}
        imgUrl= {bannerfig}
        bannerText="<span>Our mission. Transform the </span> <span>leadership talent market.</span>"
      />
       <LeadershipHub
          heading='<span>Leadership talent</span> <span>market. Redefined.</span>'
          subText='
            <p>Actualized brings a modern, <span>data-driven approach</span> to leadership acquisition. </p>
            <p>Real-time data on performance and pay helps leaders <span>maximize their earning.</span></p>
            <p> A data-driven market platform expands <span>access to opportunities and talent.</span></p>
          '
        />

        <Leaders />
       
        <Journey />
    </>
  )
}

export default about