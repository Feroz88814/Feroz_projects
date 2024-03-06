import React from 'react';
import CompanyCard from '../jobCard';
import teslaIcon from '../../../../../public/images/dashboard/Jobs/tesla.png';
import styles from '../jobs.module.scss';

const jobData = [
  {
    status: 'Declined',
    companyname: 'Tesla',
    location: 'Texas',
    jobposition: 'Chief Financial Officer',
    ceo: 'Elon Musk',
    headquarters: 'Austin, Texas, USA',
    logoUrl: teslaIcon,
  },
  {
    status: 'Declined',
    companyname: 'Mastercard',
    location: 'New York',
    jobposition: 'Chief Financial Officer',
    ceo: 'Elon Musk',
    headquarters: 'Purchase, New York, USA',
    logoUrl: teslaIcon,
  },
  // Add more job data objects as needed
];

const Closed = () => {
  return (
    <div className={styles['act-card-group']}>
      {jobData.map((job, index) => (
        <CompanyCard
          key={index}
          companycard="vertical"
          status={job.status}
          companyname={job.companyname}
          location={job.location}
          jobposition={job.jobposition}
          ceo={job.ceo}
          headquarters={job.headquarters}
          logoUrl={job.logoUrl}
        />
      ))}
    </div>
  );
};

export default Closed;
