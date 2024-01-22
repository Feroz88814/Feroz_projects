import React from 'react';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import styles from "./footer.module.scss";
import Link from "next/link";
import Image from 'next/image';
import logoImg from "../../../../public/images/svg/footerlogo.svg";
import linkdinImg from "../../../../public/images/svg/social/linkedin.svg";
import twitterImg from "../../../../public/images/svg/social/twitter.svg";
import mediumImg from "../../../../public/images/svg/social/medium.svg";

interface FooterListProps {
  items: (string | { name: string; url: string })[];
}

const FooterList: React.FC<FooterListProps> = ({ items }) => (
  <ul className={styles.act_footer_linklist}>
    {items.map((item, index) => (
      <li key={index}>
        {typeof item === 'string' ? (
          item
        ) : (
          <Link className={styles.act_footerlink} href={item.url} target="_blank">
            {item.name}
          </Link>
        )}
      </li>
    ))}
  </ul>
);

const Footer: React.FC = () => {
  const executives: (string | { name: string; url: string })[] = [
    { name: 'Executives', url: 'https://linkedin.com/company/example' },
    { name: 'Companies', url: 'https://linkedin.com/company/example' },
    { name: 'Boards', url: 'https://linkedin.com/company/example' },
    { name: 'About us', url: 'https://linkedin.com/company/example' },
    { name: 'Privacy Policy', url: 'https://linkedin.com/company/example' },
  ];

  const socialLinks: { icon?: any; url: string }[] = [
    { icon: mediumImg, url: 'https://linkedin.com/company/example' },
    { icon: linkdinImg, url: 'https://twitter.com/example' },
    { icon: twitterImg, url: 'https://instagram.com/example' },
  ];

  return (
    <footer className={styles.act_footer}>
      <Container>
        <Row>
          <Col xxl={11} lg={12} className="mx-auto">
            <div className={styles.act_footer__grid}>
              <div className={styles.act_footer__leftwrap}>
                <div className={`${styles.act_logoinfo} mb-2`}>
                  <Image
                      src={logoImg}
                      alt="My SVG Image"
                      width={185}
                      height={44}
                    />
                    {/* <span>Actualized</span> */}
                </div>
                <span>New York, NY</span>
                <p className={`${styles.act_footer__leadtext} mt-3 fs-16 fw-medium`}><i>At the intersection of market economics and ambition</i></p>
              </div>

              <div className={styles.act_footer__rightwrap}>
                <FooterList items={executives} />
                
                <div>
                  <h6>Contact us</h6>
                  <Link className={styles.act_footerlink} href="mailto:team@actualized.io">
                    team@actualized.io
                  </Link>
                </div>

                <div className="footer-list">
                  <h4 className='fs-18'>Follow us on</h4>
                  <ul className={styles.act_sociallist}>
                    {socialLinks.map((link, index) => (
                      <li key={index}>
                        <Link href={link.url} target="_blank">
                          <Image
                            src={link.icon}
                            alt="My SVG Image"
                            width={18}
                            height={18}
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <p className='text-center'>© 2024 Actualized - All Rights Reserved</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
