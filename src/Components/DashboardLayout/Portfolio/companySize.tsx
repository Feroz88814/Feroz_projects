import React from 'react'
import HeadingComponent from '../Common/Title';
import CompanyCards from './companyCards';

const CompanySize = ({data} : any) => {
  return (
    <div className='act-border-rec act-border-rec--space'>
      <HeadingComponent
            title="Current Company Size" subTitle={true}
          />
          <CompanyCards companyData={data}/>
    </div>
  )
}

export default CompanySize;
