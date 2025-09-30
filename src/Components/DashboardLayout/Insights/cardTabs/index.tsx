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

  const downloadPdfComp = async () => {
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
      const sections = ['0download', '1download', '2download', '3download'] // IDs of the sections you want to capture
      const pdf = new jsPDF('p', 'mm', 'a4')
      pdf.text(`${name}'s Dashboard`, 12, 12)

      for (let i = 0; i < sections.length; i++) {
        const element: any = document.getElementById(sections[i])
        try {
          const canvas = await html2canvas(element)
          const imgData = canvas.toDataURL('image/png')
          // Add image to the PDF
          if (i > 0) pdf.addPage() // Add a new page before adding the next section
          if (i === 0) {
            pdf.addImage(imgData, 'PNG', 45, 15, 110, 280)
          } else if (i === 3) {
            pdf.addImage(imgData, 'PNG', 45, 5, 110, 100)
          } else if (i === 1) {
            pdf.addImage(imgData, 'PNG', 45, 5, 110, 280)
          } else {
            pdf.addImage(imgData, 'PNG', 45, 5, 110, 290)
          }
        } catch (error) {
          console.error('Error capturing screenshot:', error)
        }
      }

      pdf.save('MoreInsight.pdf')
    }
  }

  const tabsData = [
    {
      title: 'Market Comparison',
      description: 'Industry group comparison',
      content: <MarketContent dashData={dashData} />,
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
      title: 'Potential Earnings',
      description: 'Potential career earnings refer to ---',
      content: <PotentialContent dashData={dashData} />,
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
        containerid="moreinside"
        download={download}
      />
      <div>
        {isDesktop ? (
          <div id="moreInsight">
            {/* style={{ marginBottom: '4rem' }} */}
            {tabsData.map((tab, index) => (
              <div
                key={index}
                style={{
                  display: activeTab === index || download ? 'block' : 'none',
                  marginBottom: download ? '2rem' : '',
                  overflow: 'scroll',
                }}
                id={index + 'download'}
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
