import React from 'react';
import styles from "./Banner.module.scss";
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Link from "next/link";

interface BannerProps {
  imageUrl: any;
  altText: string;
  bannerText: string;
  bannerHighlight: string;
}

const Banner: React.FC<BannerProps> = ({ imageUrl, altText, bannerText, bannerHighlight }) => {
    console.log('Image URL:', imageUrl);
  return (
    <section className={styles.act_bannerwrapper}>
      <img src={imageUrl} alt={altText} className={`${styles.act_bannerFig} act-imgfit`} />
        <div className={`${styles.act_bannerContent} act-flexVr flex-column`}>
          <Container>
              <Row>
                <Col xl={7} lg={12} className="mx-auto text-center">
                    <h1 className='h1 text-center'>
                        {bannerText}
                        <span className='txt-red d-block'>{bannerHighlight}</span>
                    </h1>
                    <p className='fs-20 px-md-5 mx-xl-5'>An exclusive platform for CEOs, C-Suite Executives and C-Suite Successors.</p>
                    <Link className='act-btn act-btn--lg act-btn-default mt-md-5' href="mailto:team@actualized.io">Check Membership</Link>
                </Col>
              </Row>
          </Container>
      </div>
      </section>
  );
};

export default Banner;
