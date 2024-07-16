import React, { useEffect, useState } from 'react'
import CustomTabs from '../../Common/customTabs'
import MarketContent from '../cardTabsContent/marketContent'
import PotentialContent from '../cardTabsContent/potentialContent'
import CompensationContent from '../cardTabsContent/compensationContent'
import SalaryContent from '../cardTabsContent/salaryContent'
import { useWindowSize } from '../../../Common/Methods'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const CardTabs = ({
  dashData,
  download,
  setDownload,
  setLoading,
  name,
}: any) => {
  const [activeTab, setActiveTab] = useState(0)
  const handleTabSelect = (index: number) => {
    setActiveTab(index)
  }
  const { width } = useWindowSize()

  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  const downloadPdfComp = () => {
    const input: any = document.getElementById('moreInsight')

    //it working in desktop
    if (isDesktop) {
      return new Promise((resolve, reject) => {
        html2canvas(input, {
          width: input.offsetWidth,
          height: input.offsetHeight,
        })
          .then((canvas: any) => {
            const imgWidth = 180 // Width of the image in the PDF
            const pageHeight = 297 // Height of an A4 page in mm (portrait orientation)
            const imgHeight = (canvas.height * imgWidth) / canvas.width
            const margin = 12 // Margin from the left
            const doc = new jsPDF('p', 'mm')
            let heightLeft = imgHeight
            //let position = 0

            // Adding text to the header
            doc.text(`${name}'s Dashboard`, 10, 10)

            // Function to add a part of the canvas to the PDF
            const addImageToPDF = (
              doc: any,
              canvas: any,
              position: any,
              height: any,
            ) => {
              const imgData = canvas.toDataURL('image/png')
              doc.addImage(imgData, 'PNG', margin, position, imgWidth, height)
            }

            // Add the first part of the image
            addImageToPDF(
              doc,
              canvas,
              margin,
              Math.min(heightLeft, pageHeight - margin),
            )
            heightLeft -= pageHeight - margin

            // Add remaining parts of the image
            // while (heightLeft > 0) {
            //   position = margin // Reset position to top margin for new pages
            //   doc.addPage()
            //   addImageToPDF(
            //     doc,
            //     canvas,
            //     position,
            //     Math.min(heightLeft, pageHeight - margin),
            //   )
            //   heightLeft -= pageHeight - margin
            // }

            doc.save('MoreInsights.pdf')
            resolve(true)
          })
          .catch((error: any) => {
            reject(error) // Reject the promise if there's an error
          })
      })
    } else {
      return new Promise((resolve, reject) => {
        html2canvas(input, {
          width: input.offsetWidth,
          height: input.offsetHeight,
        })
          .then((canvas: any) => {
            const imgWidth = 180
            const pageHeight = 297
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
            doc.save('MoreInsights.pdf')
            resolve(true)
          })
          .catch((error: any) => {
            reject(error) // Reject the promise if there's an error
          })
      })
    }
  }

  const tabsData = [
    {
      title: 'Potential Earnings',
      description: 'Potential career earnings refer to ---',
      content: <PotentialContent dashData={dashData} />,
    },
    {
      title: 'Productivity Ratios',
      description: 'Difference between you and the highest paid median',
      content: <SalaryContent dashData={dashData} />,
    },
    {
      title: 'Compensation Structure',
      description: 'Industry group comparison',
      content: <CompensationContent dashData={dashData} />,
    },
    {
      title: 'Market Comparison',
      description: 'Industry group comparison',
      content: <MarketContent dashData={dashData} />,
    },
  ]

  useEffect(() => {
    if (download) {
      let calldownload = setTimeout(() => {
        downloadPdfComp().then(() => {
          setLoading(false)
          setDownload(false)
        })
      }, 5000)
      return () => clearTimeout(calldownload)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [download])
  return (
    <>
      <CustomTabs
        tabsData={tabsData}
        onTabSelect={handleTabSelect}
        layout="horizontal"
      />
      <div>
        {isDesktop || download ? (
          <div id="moreInsight" style={{ marginBottom: '4rem' }}>
            {tabsData.map((tab, index) => (
              <div
                key={index}
                style={{
                  display: activeTab === index || download ? 'block' : 'none',
                  marginBottom: download ? '2rem' : '',
                }}
              >
                {tab.content && React.cloneElement(tab.content, { dashData })}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </>
  )
}

export default CardTabs
