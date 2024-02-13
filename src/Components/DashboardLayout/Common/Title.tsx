import React from 'react';

// Functional Component Example
const HeadingComponent = ({ title } : any) => {
  return (
    <div>
      <h1 className='act-dashboard-heading fw-semibold'>{title}</h1>
    </div>
  );
};

export default HeadingComponent;
