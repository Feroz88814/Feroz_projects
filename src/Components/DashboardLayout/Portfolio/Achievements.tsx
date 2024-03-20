import React from 'react'
import HeadingComponent from '../Common/Title'
import TopAcheivements from '../../../Onboarding/info/TopAcheivements'

const Achievements = () => {
  // Define or retrieve data
  const data = [
    // mock data array
    { id: 1, title: "Achievement 1" },
    { id: 2, title: "Achievement 2" },
    // Add more items as needed
  ];

  // Define or retrieve handleChangeQut function
  const handleChangeQut = (qutParam: any) => {
    // Handle change function logic
    console.log("handleChangeQut called with parameter:", qutParam);
  };

  // Define or retrieve alldata
  const alldata = {
    // mock alldata object
    1: { answer: "Answer 1" },
    2: { answer: "Answer 2" },
    // Add more key-value pairs as needed
  };
  return (
    <div className='act-border-rec act-border-rec--space'>
      <HeadingComponent
            title="Achievements" subTitle={true}
          />
             <TopAcheivements
                data={data[7]}
                handleChangeQut={handleChangeQut}
                answerType="topAcheivement"
                alldata={alldata}
              />
    </div>
  )
}

export default Achievements
