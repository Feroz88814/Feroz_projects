import React, { Suspense, useEffect } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

interface TabData {
  eventKey: string
  title: string
  component: React.LazyExoticComponent<React.ComponentType<any>>
}

interface MyTabsComponentProps {
  tabs: TabData[]
  dataset?: any
  activeTabs?: any
  setLoading?: any
  setId?: any
  name?: any
  propactiveKey?: any
  propsetActiveKey?: any
}

const MyTabsComponent: React.FC<MyTabsComponentProps> = ({
  tabs,
  dataset,
  activeTabs,
  setLoading,
  setId,
  name,
  propactiveKey,
  propsetActiveKey,
}) => {
  const [activeKey, setActiveKey] = React.useState(tabs[0]?.eventKey)

  const [stateChange,setStateChange]=React.useState(false)

  const downloadPdfComp = () => {
    const input: any = document.getElementById(`See Allid`)

    return new Promise((resolve, reject) => {
      html2canvas(input, {
        width: input.offsetWidth,
        height: input.offsetHeight,
      })
        .then((canvas: any) => {
          const imgWidth = 180
          const pageHeight = 295
          const imgHeight = (canvas.height * imgWidth) / canvas.width
          let heightLeft = imgHeight
          let position = 12
          heightLeft -= pageHeight
          const margin = 12
          const doc = new jsPDF('p', 'mm')

          // Adding text to the header
          doc.text(`${name}'s Dashboard`, 10, 10)

          doc.addImage(
            canvas,
            'PNG',
            margin,
            margin,
            imgWidth,
            imgHeight,
            '',
            'FAST',
          )
          doc.addImage(
            canvas,
            'PNG',
            margin,
            position,
            imgWidth,
            imgHeight,
            '',
            'FAST',
          )
          while (heightLeft >= 0) {
            position = heightLeft - imgHeight
            doc.addPage()
            doc.addImage(
              canvas,
              'PNG',
              margin,
              position,
              imgWidth,
              imgHeight,
              '',
              'FAST',
            )
            heightLeft -= pageHeight
          }
          doc.save('seeall.pdf')
          resolve(true)
        })
        .catch((error: any) => {
          reject(error) // Reject the promise if there's an error
        })
    })
  }

  const handleTabSelect = (key: string | null) => {
    if (key) {
      propsetActiveKey ? propsetActiveKey(key) : setActiveKey(key)
    }
  }

  useEffect(() => {
    if (activeTabs) {
      activeKey !== 'See All' ? setActiveKey(activeTabs?.replace('id', '')) : ''
      let calldownload = setTimeout(() => {
        downloadPdfComp().then(() => {
          setLoading(false)
          setId('')
        })
      }, 5000)
      return () => clearTimeout(calldownload)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeTabs])

  return (
    <Tabs
      className="act-nav-tablines ms-3 overflow-auto flex-nowrap"
      activeKey={propactiveKey || activeKey}
      onSelect={handleTabSelect}
    >
      {tabs.map((tab) => (
        <Tab
          className="hello"
          key={tab.eventKey}
          eventKey={tab.eventKey}
          title={tab.title}
          // ref={index === tabs.length - 1 ? reference : null} // Add ref to last tab
        >
          <Suspense fallback={<div>Loading...</div>}>
            {tab.component && (
              <div id={tab.eventKey + 'id'}>
                <tab.component
                  data={tab.eventKey}
                  dataset={dataset}
                  setLoading={setLoading}
                  setActiveKey={setActiveKey}
                  stateChange={stateChange}
                  setStateChange={setStateChange}
                />
              </div>
            )}
          </Suspense>
        </Tab>
      ))}
    </Tabs>
  )
}

export default MyTabsComponent
