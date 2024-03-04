import React, { useState } from 'react';
import Companies from '../Tabscontent/Active/Comapnies'; // Corrected the import name



const Active = () => {
  const [localHasJob, setLocalHasJob] = useState(false);

  const handleJobUpdate = () => {
    setLocalHasJob(true);
  };

  return (
    <div>
      {localHasJob ? (
        <Companies />
      ) : (
        <div className='act-border-rec act-border-rec--space text-center'>
         <h3 className='fs-32 fw-semibold txt-blue-60'>There is no job outreach for you</h3>
         <p className='fs-20 txt-gray-60 pb-3'>Are you looking for opportunities? </p>
          <button className='act-btn act-btn-primary mt-md-4' onClick={handleJobUpdate}>Update job preferences</button>
        </div>
      )}
    </div>
  );
};

export default Active;
