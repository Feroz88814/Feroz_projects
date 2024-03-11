import React, { useState } from 'react'
import styles from './companies.module.scss'
import CompanyCard from '../../jobCard'
import teslaIcon from '../../../../../../public/images/dashboard/Jobs/tesla.png'
import CustomModal from '../../../../Common/modal';
import Accepted from '../../modalPopups/Accepted';


interface CompaniesProps {
  listItems?: string[];
  heading?: string;
}

const Comapnies: React.FC<CompaniesProps> = ({ listItems, heading }) => {

  const [modalIsOpen, setModalIsOpen] = useState(false);


  listItems = ['Develop and implement the companys technology strategy and roadmap.', 'Identify and evaluate new technologies and solutions that align with our business goals.', 'Lead the technology team and manage their performance to deliver high-quality work.', 'Collaborate with cross-functional teams to ensure our technology solutions meet the needs of our customers and align with our business goals', 'Ensure the security and reliability of our technology solutions.', 'Oversee the development and maintenance of our technology infrastructure and systems.', 'Manage the technology budget and ensure it supports our business objectives.', 'Provide leadership and guidance to the technology team and promote a culture of innovation and collaboration.'];
  heading= 'You’ll be expected to take over the following responsibilities:'

  const generateListHtml = () => {
    const itemsToUse = listItems;

    if (Array.isArray(itemsToUse)) {
      const listItemsHtml = itemsToUse.map((item, index) => `<li class="${styles['act-unorderlist__item']}" key=${index}>${item}</li>`).join('');
      const headingHtml = heading ? `<h6 class="fw-medium">${heading}</h6>` : '';
      return `${headingHtml}<ul class="${`${styles['act-unorderlist']} pt-2 pt-md-3`}">${listItemsHtml}</ul>`;
    } else {
      return '';
    }
  };

  const openModal = () => {
    setModalIsOpen(true);
  };

  const closeModal = () => {
    setModalIsOpen(false);
  };

  const handleLaterClick = () => {
    closeModal(); // Close the modal
  };


  return (
    <div>
      <div className={`${styles['act-cardlg']} act-border-rec p-0`}>
        {/* Header */}
        <div
          className={`${styles['act-cardlg__header']} act-card-gradient act-card-gradient--transparent h-100`}
        >
          <CompanyCard
            companycard="horizontal"
            jobposition="Chief Financial Officer (CFO)"
            logoUrl={teslaIcon}
            location={'California'}
          />
          <div className={styles['act-cardlg__header-right']}>
            <span className='fs-18 fw-semibold txt-red'>Decline</span>
            <button className={`act-btn act-btn-primary ${styles['act-modaloveride-btn']}`} onClick={openModal}>Accept Offer</button>

            <CustomModal dynamicClass='act-modal-sm' isOpen={modalIsOpen} closeModal={closeModal} content={<Accepted onCloseModal={handleLaterClick} />}  />

          </div>
        </div>

           {/* Body */}
        <div className={styles['act-cardlg__body']}>
         <div dangerouslySetInnerHTML={{ __html: generateListHtml() }} />
        </div>
      </div>
    </div>
  )
}
export default Comapnies
