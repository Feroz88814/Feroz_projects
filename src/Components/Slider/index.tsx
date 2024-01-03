import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import styles from "./Slider.module.scss";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import Image from "next/image";
import { Swiper as SwiperType,} from 'swiper';

import Line4 from "../../../public/images/Slider/Line4.png"
import Slide1 from "../../../public/images/Slider/Slider1.jpg";
import PrevIcon from "../../../public/images/svg/slider/PrevIcon.svg"
import NextIcon from "../../../public/images/svg/slider/NextIcon.svg"

import { Navigation } from "swiper/modules";

const sliderData = [
  {
    title: "High Performance Organizations: Are they good for High Performers?",
    desc: "The quest for high performance organizations is relentless. Leaders love building high performance organizations!",
    image: Slide1,
    date: "June 29, 2023",
  },
  {
    title: "Why Does Leadership Development Fail?",
    desc: "Leadership Development is an obsession. Based on who you ask, the ‘leadership development’ industry is worth $10 - $15 billion dollars.",
    image: Slide1,
    date: "June 29, 2023",
  },
  {
    title: "Waiting for forever to succeed your boss?",
    desc: "Are you one of those smart leaders who has been on the succession plan of your boss for the more than a couple of years now?",
    image: Slide1,
    date: "June 29, 2023",
  },
  {
    title: "Why Does Leadership Development Fail?",
    desc: "Leadership Development is an obsession. Based on who you ask, the ‘leadership development’ industry is worth $10 - $15 billion dollars.",
    image: Slide1,
    date: "June 29, 2023",
  },
  {
    title: "Waiting for forever to succeed your boss?",
    desc: "Are you one of those smart leaders who has been on the succession plan of your boss for the more than a couple of years now?",
    image: Slide1,
    date: "June 29, 2023",
  },
  {
    title: "Why Does Leadership Development Fail?",
    desc: "Leadership Development is an obsession. Based on who you ask, the ‘leadership development’ industry is worth $10 - $15 billion dollars.",
    image: Slide1,
    date: "June 29, 2023",
  },
  {
    title: "Waiting for forever to succeed your boss?",
    desc: "Are you one of those smart leaders who has been on the succession plan of your boss for the more than a couple of years now?",
    image: Slide1,
    date: "June 29, 2023",
  },
];

gsap.registerPlugin(ScrollTrigger);

const Slider = () => {
    const swiperRef = useRef<SwiperType>();
  
    useEffect(() => {
      gsap.from(".gsap-sec-solo .txt", {
        opacity: 0,
        x: -80,
        stagger: 0.3,
        delay: 1,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: ".gsap-sec-solo",
          start: "top 80%", // Adjust the start position as needed
        },
      });
      gsap.from(".gsp-slider .item", {
        opacity: 0,
        stagger: 0.3,
        delay: 1.6,
        x: -80,
        duration: 1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: ".gsap-sec-solo",
          start: "top 70%", // Adjust the start position as needed
        },
      });
    }, []);

  return (
    <section className={`${styles.container} gsap-sec-solo`}>
      <h2 className="h2 mb-4 ms-3 ms-md-0 txt">Leadership Hub</h2>
      <Swiper
      breakpoints={{
        640: {
            slidesPerView: 2,
            spaceBetween: 20,
            centeredSlides:false
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 40,
            centeredSlides:false
          },
          }
      }
      centeredSlides ={true}
        slidesPerView={1.1}
        spaceBetween={10}
        pagination={{
          clickable: true,
        }}
        // modules={[Pagination]}
        className={`${styles.mySwiper} gsp-slider`}
        modules={[Navigation]}
        onBeforeInit={(swiper) => {
          swiperRef.current = swiper;
        }}
        
      >
        {sliderData.map((item) => (
          <SwiperSlide className={`${styles.swiper_slide} item`}>
            <Image
              src={item.image}
              width={425}
              height={340}
              alt="Picture of the author"
            />
            <div className={`${styles.date} fs-16 fw-medium`}>{item.date}</div>
            <div className={`${styles.title} fs-24 fw-medium`}>{item.title}</div>
            <div className={`${styles.desc} fs-16`}>{item.desc}</div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className={styles.btn_container}>
        <div >
        <button className={styles.icon_btn} onClick={() => swiperRef.current?.slidePrev()}>
        <Image
            src={PrevIcon}
            alt="My SVG Image"
            width={18}
            height={18}
          />
        </button>
        <button className={styles.icon_btn} onClick={() => swiperRef.current?.slideNext()}>
        <Image
            src={NextIcon}
            alt="My SVG Image"
            width={18}
            height={18}
          />
        </button>
        </div>
        <div className={styles.view_all}>View All</div>
      </div>
      <Image
      alt="line"
      className={styles.bg_img}
              src={Line4} />
    </section>
  );
};

export default Slider;
