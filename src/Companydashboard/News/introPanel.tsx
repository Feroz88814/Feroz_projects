// components/IntroPanel.tsx
import React, { useEffect } from 'react'
import styles from './News.module.scss'

interface IntroPanelProps {
  apiUrl: string
  mockData?: {
    date: string
    greeting: string
  }
}

const IntroPanel: React.FC<IntroPanelProps> = ({ apiUrl, mockData }) => {
  // const [panelContent, setPanelContent] = useState({
  //   date: '',
  //   greeting: '',
  // });

  const panelContent = {
    date: 'Monday, 24th December ',
    greeting: 'Good evening, John!',
  }
  useEffect(() => {
    const fetchData = async () => {
      // try {
      //   // Use mock data if provided, otherwise, fetch from the API
      //   const data = mockData || (await fetch(apiUrl).then((res) => res.json()));
      //   setPanelContent({
      //     date: data.date,
      //     greeting: data.greeting,
      //   });
      // } catch (error) {
      //   console.error('Error fetching data:', error);
      // }
    }

    fetchData()
  }, [apiUrl, mockData])

  return (
    <div className="act-panel act-panel--shadow mt-3">
      <span
        className={`${styles['act-paneldate']} fs-20 txt-blue-50 fw-medium`}
      >
        {panelContent.date}
      </span>
      <h4 className={`${styles['act-panel-leadtxt']} fw-semibold mt-2 mb-0`}>
        {panelContent.greeting}
      </h4>
    </div>
  )
}

export default IntroPanel
