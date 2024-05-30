import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './News.module.scss'

interface BlogCardProps {
  blogsData: any
}

const ActualizedBlogs: React.FC<BlogCardProps> = ({ blogsData }) => {
  return (
    <div className="act-panel act-panel--shadow">
      <h3
        className="fs-24 mb-3"
        style={{ color: '#214B9C', fontWeight: '600' }}
      >
        From Actualized
      </h3>
      {/* <p className="fs-14">Read latest from our medium blog</p> */}
      <div className={`${styles['act-cardgroup']} mt-3`}>
        {blogsData &&
          blogsData.map((blogcard: any) => (
            <Link
              key={blogcard.id}
              className={`${styles['act-thumbnial-card']} act-link act-link--info`}
              href={blogcard.url}
              target="_blank"
            >
              <h6 className="mb-1 fs-16">{blogcard.title}</h6>
              <Image
                height={172}
                width={280}
                className="act-imgfit"
                src={blogcard.featured_image.large}
                alt="icon"
                style={{ objectPosition: 'top' }}
              />
            </Link>
          ))}
      </div>
    </div>
  )
}
export default ActualizedBlogs
