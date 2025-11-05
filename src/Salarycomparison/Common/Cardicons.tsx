import React from 'react';
import Image from 'next/image';
import Visa from '../../../public/images/SalaryComparison/Cards/Visa.png';
import Mastercard from '../../../public/images/SalaryComparison/Cards/master.png';
import Amex from '../../../public/images/SalaryComparison/Cards/amex.png';
import Discover from '../../../public/images/SalaryComparison/discover.png';
import styles from '../../Salarycomparison/Common/PaymentModal.module.scss';

interface CardIconsProps {
  size?: number;
  height?: number;
  className?: string;
  showOnly?: string; 
  includeDiscover?: boolean;
}

const CardIcons: React.FC<CardIconsProps> = ({ 
  size = 35, 
  height = 35, 
  className = '', 
  showOnly,
  includeDiscover = true 
}) => {
  const cardTypes = [
    { id: 'visa', name: 'Visa', icon: Visa },
    { id: 'mastercard', name: 'Mastercard', icon: Mastercard },
    { id: 'amex', name: 'American Express', icon: Amex },
    ...(includeDiscover ? [{ id: 'discover', name: 'Discover', icon: Discover }] : [])
  ];

  const cardsToShow = showOnly 
    ? cardTypes.filter(card => card.id === showOnly.toLowerCase())
    : cardTypes;

  return (
    <div className={`${styles.cardIcons} ${className} m-2`}>
      {cardsToShow.map((card) => (
        <Image 
          key={card.id}
          src={card.icon} 
          alt={card.name} 
          width={size}
          height={height}
          className={styles.cardIcon}
        />
      ))}
    </div>
  );
};

export default CardIcons;