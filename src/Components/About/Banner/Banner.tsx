import React from 'react'
import { Container } from 'react-bootstrap'
import Image from 'next/image'
import banner from '../../../../public/images/About/banner.jpg' 
import styles from "./banner.module.scss"

function Banner() {
    return (
        <section className={`${styles.about_banner}`}>
            <Image className="w-100 h-100" src={banner} alt={''} />
            <div className={`${styles.banner_text} act-flexVr`}>
                <Container>
                    <div className='col-xl-10 mx-auto'>
                        <h1 className='fs-64 txt-fade text-center'>Our mission. </h1>
                        <h1 className='fs-64 txt-fade text-center'>Transform the <span>leadership talent market.</span> </h1>
                    </div>
                </Container>
            </div>
            
        </section>
    )
}

export default Banner