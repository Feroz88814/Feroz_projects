import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './News.module.scss'

interface BlogCardProps {
  blogsData: {
    heading: string
    image: string
    link: any
  }[]
}

const ActualizedBlogs: React.FC<BlogCardProps> = ({ blogsData }) => {
  return (
    <div className="act-panel act-panel--shadow">
      <h3 className="fs-24 mb-3">From Actualized</h3>
      <p className="fs-14">Read latest from our medium blog</p>
      <div className={`${styles['act-cardgroup']} mt-3`}>
        {blogsData.map((blogcard, index) => (
          <Link
            key={index}
            className={`${styles['act-thumbnial-card']} act-link act-link--info`}
            href={blogcard.link}
          >
            <h6 className="mb-1 fs-16">{blogcard.heading}</h6>
            <Image
              height={172}
              className="act-imgfit"
              src={blogcard.image}
              alt="icon"
            />
          </Link>
        ))}
      </div>
    </div>
  )
}
export default ActualizedBlogs
