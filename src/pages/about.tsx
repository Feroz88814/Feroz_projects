import React from 'react'
import Leaders from '../Components/About/Leaders/Leaders'
import Journey from '../Components/About/YourJourney/Journey'
import LeadershipHub from '../Components/Home/LeadershipHub'
import Banner from '../Components/Home/Banner'
import bannerfig from '../../public/images/About/banner.jpg'
import { base_url } from './api/base'
import axios from 'axios'
import Head from 'next/head'

function about({ data, error }: any) {
  console.log('raj', data, error)
  return (
    <>
      <Head>
        <title>Actualized | About us</title>
      </Head>
      <Banner
        Bannervideo={false}
        imgUrl={bannerfig}
        bannerText={data?.banner?.heading}
      />
      <LeadershipHub
        heading={data?.intro.heading}
        subText={data?.intro.content}
      />
      <Leaders heading={data?.teams.heading} teamcards={data.teams.cards} />
      <Journey
        heading={data?.hero.heading}
        buttonText={data?.hero?.cta_text}
        url={data?.hero?.cta_link}
        buttonTexttwo={data?.hero?.cta_text_two}
        urlTwo={data?.hero?.cta_link_two}
      />
    </>
  )
}

export default about

export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/about`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
