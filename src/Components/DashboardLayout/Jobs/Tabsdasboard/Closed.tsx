import React from 'react';
import CompanyCard from '../jobCard';
import styles from '../jobs.module.scss';
import { opportunityRequest } from '../../../../pages/api/companiesOnboarding';




const Closed = () => {
  const [user, setUser] = React.useState<any>([]);

  React.useEffect(() => {
    const params = {
      key: "record_status",
      value: "active"
    };
    opportunityRequest(params).then((res: any) => {
      setUser(res?.data?.data);

    });
  }, []);
  return (
    <div className={styles['act-card-group']}>
      {user
        .filter((job: any) => job.shortlisted_status === "Request Declined").map((job: any) => (
          <CompanyCard
            key={job.shortlisted_id}
            companycard="vertical"
            status={job.shortlisted_status}
            companyname={job.company_name}
            location={job.location}
            jobposition={job.candidate_role}
            ceo={job.ceo_name}
            headquarters={job.company_headquaters}
            logoUrl={job.company_logo}

          />
        ))}
    </div>
  );
};

export default Closed;
