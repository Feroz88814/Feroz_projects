import React from 'react'
import ContactUs from '../Components/Contact/ContactUs'
import Accordion from '../Components/Contact/Accordion/Accordion'
import axios from 'axios'
import { base_url } from './api/base'

function contact({ data, error }: any) {
  console.log('raj', error)
  return (
    <>
      <ContactUs
        heading={data?.banner?.heading}
        faqheading={data?.form?.heading}
      />
      <Accordion heading={data?.faq.heading} faqaccordian={data.faq.posts} />
    </>
  )
}

export default contact

export async function getServerSideProps() {
  try {
    const response = await axios.post(`${base_url}/contact`)
    const data = response.data.data[0]
    return { props: { data } }
  } catch (error: any) {
    return { props: { error: error.message } }
  }
}
