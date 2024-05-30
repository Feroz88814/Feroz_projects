import React from 'react'
import ContactUs from '../Components/Contact/ContactUs'
import Accordion from '../Components/Contact/Accordion/Accordion'
import axios from 'axios'
import { base_url } from './api/base'

function contact({ data, error }: any) {
  if (error) {
    return (
      <h1 className="text-center w-100 h-100 my-5">
        something went wrong please refresh the page
      </h1>
    )
  }

  return (
    <>
      <Accordion heading={data?.faq.heading} faqaccordian={data.faq.posts} />
      <ContactUs
        heading={data?.banner?.heading}
        faqheading={data?.form?.heading}
        lookingfor={data?.form?.dropdown}
      />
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
