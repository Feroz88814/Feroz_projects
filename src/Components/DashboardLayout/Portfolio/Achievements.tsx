import React from 'react'
import HeadingComponent from '../Common/Title'
// import SpiderChat from '../../Common/SpiderChat';

const Achievements = () => {

  // const options = [
  //   { label: 'Option 1' },
  //   { label: 'Option 2' },
  //   { label: 'Option 3' },
  //   { label: 'Option 4' },
  //   { label: 'Option 5' },
  //   { label: 'Option 6' },
  //   // Add more options as needed
  // ];
 
  return (
    <div className='act-border-rec act-border-rec--space'>
      <HeadingComponent
            title="Achievements" subTitle={true}
          />
      {/* <SpiderChat options={options} /> */}
    </div>
  )
}

export default Achievements
