import React, { useState, useEffect } from 'react'
import SwiperCore from 'swiper'
import 'swiper/css'
import { Mousewheel, Pagination } from 'swiper/modules'
import 'swiper/css/navigation'
import 'swiper/css/scrollbar'
import styles from './card.module.scss'
import { Swiper, SwiperSlide } from 'swiper/react'

// Install Swiper modules
SwiperCore.use([Mousewheel, Pagination])

interface SelectedOption {
  label: string
  value: string
}

interface JobRolesCardProps {
  options: SelectedOption[]
  selectedOptions: SelectedOption[]
  sliderValue?: number
  fromStep?: boolean
  fromStep2?: boolean
}

const JobRolesCard: React.FC<JobRolesCardProps> = ({
  options,
  selectedOptions,
  sliderValue,
  fromStep = true,
  fromStep2 = true,
}: any) => {
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(
    Math.floor(sliderValue / 10),
  )
  const [renderSelected, setRenderSelected] = useState<boolean>(false)
  const [swiperInstance, setSwiperInstance] = useState<any>(null)

  useEffect(() => {
    setActiveSlideIndex(Math.floor(sliderValue / 10))
    // Scroll to the center slide programmatically
    if (swiperInstance) {
      swiperInstance.slideTo(Math.floor(sliderValue / 10))
    }
  }, [sliderValue, swiperInstance])

  useEffect(() => {
    // Set renderSelected to true after a brief delay to trigger the transition
    const timeout = setTimeout(() => {
      setRenderSelected(true)
    }, 100)
    return () => clearTimeout(timeout)
  }, [selectedOptions])

  // Function to shuffle the options array
  const shuffleArray = (array: any[]) => {
    let currentIndex = array.length
    let temporaryValue
    let randomIndex
    while (0 !== currentIndex) {
      randomIndex = Math.floor(Math.random() * currentIndex)
      currentIndex -= 1
      temporaryValue = array[currentIndex]
      array[currentIndex] = array[randomIndex]
      array[randomIndex] = temporaryValue
    }

    return array
  }

  return (
    <div className="position-relative">
      {!sliderValue ? (
        <div className={styles.roles_card}>
          <div
            className={`${
              !fromStep || fromStep2
                ? `${styles.card} fs-2 gap-4`
                : `${styles.card} fs-24 gap-4`
            }`}
          >
            {shuffleArray(options).map((option: any, index: number) => (
              <p
                className={` ${renderSelected ? styles.transition : ''}`}
                key={index}
                // style={{
                //   marginLeft: selectedOptions.length ? '20px' : '0px',
                // }}
              >
                {option.value}
              </p>
            ))}
          </div>
          {selectedOptions.length > 0 && (
            <div className={styles.selected}>
              {selectedOptions.map((option: any, index: any) => (
                <p className={`${styles.textContent} fs-36`} key={index}>
                  {option.value}
                </p>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div
          className={`${styles.sliderCard} d-flex flex-column justify-content-center text-center gap-5 p-4`}
        >
          <Swiper
            direction={'vertical'}
            slidesPerView={3}
            spaceBetween={30}
            centeredSlides={true}
            mousewheel={true}
            autoplay={{ delay: 500, disableOnInteraction: false }} // Autoplay configuration
            pagination={{
              clickable: true,
            }}
            className="mySwiper"
            style={{
              height: '400px',
              marginTop: '20px',
              marginBottom: '0px',
            }} // Set the height here
            onSwiper={(swiper) => setSwiperInstance(swiper)}
          >
            {[...Array(11)].map((_, index) => (
              <SwiperSlide key={index} className="mt-1">
                <p
                  className={`
                  ${index === activeSlideIndex ? styles.centerValue : ''}
                `}
                >
                  {index * 10}%
                </p>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </div>
  )
}

export default JobRolesCard
