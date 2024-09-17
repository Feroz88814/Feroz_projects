import React, { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import styles from './Slider.module.scss'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/pagination'
import Image from 'next/image'
import { Swiper as SwiperType } from 'swiper'
import Line4 from '../../../public/images/Slider/Line4.png'
import PrevIcon from '../../../public/images/svg/slider/PrevIcon.svg'
import NextIcon from '../../../public/images/svg/slider/NextIcon.svg'
import { Navigation } from 'swiper/modules'
import { useRouter } from 'next/router'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const Slider = ({ cards, sliderHeading }: any) => {
  const swiperRef = useRef<SwiperType>()
  useEffect(() => {
    gsap.from('.gsap-sec-solo .txt', {
      opacity: 0,
      x: -80,
      stagger: 0.3,
      delay: 1,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsap-sec-solo',
        start: 'top 70%', // Adjust the start position as needed
      },
    })
    gsap.from('.gsp-slider .item', {
      opacity: 0,
      stagger: 0.3,
      delay: 1.6,
      x: 80,
      duration: 1,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: '.gsap-sec-solo',
        start: 'top 60%', // Adjust the start position as needed
      },
    })
  }, [])
  const router = useRouter()

  const blogNavigate = (url: string) => {
    if (url) {
      router.push(url, '_blank')
    }
  }

  return (
    <section
      className={`${styles.act_Sliderwrap} ${sliderHeading ? 'act-section100' : ''
        } gsap-sec-solo`}
    >
      <div className="container">
        {sliderHeading ? (
          <h2 className="h2 mb-4 mb-md-5 ms-3 ms-md-0 txt">{sliderHeading}</h2>
        ) : (
          <h2 className="h2 mb-4 mb-md-5 ms-3 ms-md-0 txt">Leadership Hub</h2>
        )}
        <Swiper
          breakpoints={{
            320: {
              slidesPerView: 1,
              spaceBetween: 15,
              centeredSlides: false,
            },
            420: {
              slidesPerView: 1,
              spaceBetween: 20,
              centeredSlides: false,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
              centeredSlides: false,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 40,
              centeredSlides: false,
            },
          }}
          centeredSlides={true}
          slidesPerView={1.1}
          spaceBetween={10}
          pagination={{
            clickable: true,
          }}
          // modules={[Pagination]}
          className={`${styles.mySwiper} gsp-slider`}
          modules={[Navigation]}
          onBeforeInit={(swiper) => {
            swiperRef.current = swiper
          }}
        >
          {cards?.map((item: any) => (
            <SwiperSlide
              key={item.id}
              className={`${styles.swiper_slide} item ${item.url ? styles.swiper_show_cursor : styles.swiper_hide_cursor}`}
              onClick={() => blogNavigate(item.url)}
            >
              <Image
                unoptimized
                src={item.image}
                width={425}
                height={340}
                className={styles.act_sliderfig}
                alt="Picture of the author"
              />
              <div className={`${styles.date} fs-16 fw-medium`}>
                {item.date}
              </div>
              <div className={`${styles.title} fs-24 fw-medium`}>
                {item.title}
              </div>
              <div className={`${styles.content} fs-16`}>{item.content}</div>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className={styles.btn_container}>
          <div>
            <button
              className={styles.icon_btn}
              onClick={() => swiperRef.current?.slidePrev()}
            >
              <Image src={PrevIcon} alt="My SVG Image" width={18} height={18} />
            </button>
            <button
              className={styles.icon_btn}
              onClick={() => swiperRef.current?.slideNext()}
            >
              <Image src={NextIcon} alt="My SVG Image" width={18} height={18} />
            </button>
          </div>
          <Link
            href="https://actualized.medium.com"
            className={styles.view_all}
          >
            View All
          </Link>
        </div>
        <Image alt="line" className={styles.bg_img} src={Line4} />
      </div>
    </section>
  )
}

export default Slider
