import React, { Suspense, useEffect } from 'react'
import { Tabs, Tab } from 'react-bootstrap'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { useWindowSize } from '../Methods'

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

  const [stateChange, setStateChange] = React.useState(false)

  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  const downloadPdfComp = async () => {
    if (isDesktop) {
      const input: any = document.getElementById(`See Allid`)
      return new Promise((resolve, reject) => {
        html2canvas(input, {
          width: input.offsetWidth,
          height: input.offsetHeight,
        })
          .then((canvas: any) => {
            const imgWidth = 150
            const pageHeight = 295
            const imgHeight = (canvas.height * imgWidth) / canvas.width
            let heightLeft = imgHeight
            let position = 10
            heightLeft -= pageHeight
            const margin = 10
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
    } else {
      const sections = ['Playdownload', 'Performancedownload', 'Paydownload'] // IDs of the sections you want to capture
      const pdf = new jsPDF('p', 'mm', 'a4')
      pdf.text(`${name}'s Dashboard`, 12, 12)

      for (let i = 0; i < sections.length; i++) {
        const element: any = document.getElementById(sections[i])
        try {
          const canvas = await html2canvas(element)
          const imgData = canvas.toDataURL('image/png')
          // Add image to the PDF
          if (i > 0) pdf.addPage() // Add a new page before adding the next section
          pdf.addImage(imgData, 'PNG', 12, 12, 150, 280)
        } catch (error) {
          console.error('Error capturing screenshot:', error)
        }
      }

      pdf.save('seeall.pdf')
    }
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
      className="act-nav-tablines overflow-auto flex-nowrap"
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
