import React from 'react';

interface BannerProps {
  imageUrl: any;
  altText: string;
  bannerText: string;
}

const Banner: React.FC<BannerProps> = ({ imageUrl, altText, bannerText }) => {
    console.log('Image URL:', imageUrl);
  return (
    <div className="banner-container">
      <img src={imageUrl} alt={altText} className="act-imgfit" />
      <div className="banner-text">{bannerText}</div>
    </div>
  );
};

export default Banner;
