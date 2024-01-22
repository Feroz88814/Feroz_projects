// MyComponent.tsx

import React, {useEffect} from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import scrollFig from '../../../../public/images/Companies/scrollfig.webp';
import scrollFig2 from '../../../../public/images/Slider/Slider1.jpg';
import scrollFig3 from '../../../../public/images/About/banner.jpg';

gsap.registerPlugin(ScrollTrigger);

const BuildbestTeam: React.FC = () => {
  
  useEffect(() => {
    const texts = document.querySelector('.texts');

    if (!texts) {
      console.error('Element with class "texts" not found.');
      return;
    }

    // GSAP animation for pinning .images while scrolling .scroller
    gsap.to('.images', {
      scrollTrigger: {
        trigger: '.scroller',
        pin: '.images',
        scrub: 0.5,
        start: 'top top',
        end: () => '+=' + (texts.scrollHeight - window.innerHeight),
        markers: true,
        id: 'scroller',
      },
    });

    // GSAP timeline animation for transitioning between image blocks
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: '.scroller',
        start: 'top top',
        end: 'bottom',
        pin: false,
        scrub: true,
        markers: true,
        id: 'img',
      },
    });

    const images_blk = gsap.utils.toArray('.image-block');
    images_blk.forEach((img, i) => {
      if (images_blk[i + 1]) {
        tl.to(img as HTMLElement, { opacity: 0, ease: Power2.easeInOut }, `+=0.2`).to(
          images_blk[i + 1] as HTMLElement,
          { opacity: 1, ease: Power2.easeInOut },
          '<'
        );
      }
    });

    tl.to({}, {}, '+=0.2');
  }, []);


  return (
    <div className="wrapper">
      <div className="scroller">
        <div className="images">
          <div className="first-image image-block">
            <Image height={400} width={400}
              src={scrollFig}
              alt="unsplash image"
            />
          </div>

          <div className="second-image image-block">
            <Image height={400} width={400}
              src={scrollFig2}
              alt="unsplash image"
            />
          </div>

          <div className="third-image image-block">
            <Image height={400} width={400}
              src={scrollFig3}
              alt="unsplash image"
            />
          </div>

          <div className="fourth-image image-block">
            <Image height={400} width={400}
              src={scrollFig2}
              alt="unsplash image"
            />
          </div>
        </div>

        <div className="texts">
          <div className="first-text text-block">
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer
              at est eget metus convallis tempus. Quisque sit amet placerat
              nisl.
              <br />
              Proin luctus velit nec nibh rutrum consequat. Suspendisse id
              mauris lorem.
              <br />
              Donec tincidunt vulputate nulla vel lacinia. Etiam sollicitudin
              ante eget lectus luctus, at consequat nulla commodo. Morbi luctus
              diam non lorem blandit luctus.
              <br />
              Mauris consequat imperdiet felis, id mattis nulla facilisis vel.
              Cras sed tempor lacus, maximus posuere risus. Sed erat enim,
              dictum eu dui ac, dignissim scelerisque arcu.
            </p>
          </div>

          <div className="second-text text-block">
            <p>
              Lorem ipsum dolor sit amet, consectetur <br />
              adipiscing elit. Integer at est eget metus convallis tempus.
              Quisque sit amet placerat nisl. Proin luctus velit nec nibh rutrum
              consequat. Suspendisse id mauris lorem. <br />
              Donec tincidunt vulputate nulla vel lacinia. Etiam sollicitudin
              ante eget lectus luctus, at consequat
              <br />
              nulla commodo. Morbi luctus diam non lorem blandit luctus. Mauris
              consequat <br />
              imperdiet felis, id mattis nulla facilisis vel. Cras sed tempor
              lacus, maximus posuere risus. Sed erat enim, <br />
              dictum eu dui ac, dignissim scelerisque arcu.
            </p>
          </div>

          <div className="third-text text-block">
            <p>
              Lorem ipsum dolor sit amet consectetur <br />
              adipisicing elit. <br />
              Excepturi maxime placeat, <br />
              perspiciatis dolorem tempora sint id <br />
              iure in odio blanditiis vitae recusandae, <br />
              eligendi dolore fugit provident, <br />
              amet minus aperiam ad. <br />
              Quibusdam hic quam accusamus, <br />
            </p>
            <p>
              Lorem ipsum dolor sit amet consectetur <br />
              adipisicing elit. <br />
              Excepturi maxime placeat, <br />
              perspiciatis dolorem tempora sint id <br />
              iure in odio blanditiis vitae recusandae, <br />
            </p>
          </div>
        </div>
      </div>

      <div className="other">
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis
          odio sequi quaerat nisi a rem quis impedit, et consequuntur
          reprehenderit quidem dolorem, quas perspiciatis ab quam aperiam quia
          facere. Similique!
        </p>
      </div>
    </div>
  );
};

export default BuildbestTeam;
