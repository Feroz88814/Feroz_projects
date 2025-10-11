import React, { useEffect, useState, useRef } from 'react'
import styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import { getDashboarddata, getLoggedInUser } from '../../pages/api/dashboard'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
  useWindowSize,
} from '../../Components/Common/Methods'
import Image from 'next/image'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import MarketContent from './marketContent'
import HeadingComponent from '../../Companydashboard/Common/Title'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import downloadIcon from '../../../public/images/svg/dashboard/download.svg'
import { CommonContext } from '../../Components/Common/GlobalContext'
import { getSalaryComparisonById } from '../../pages/api/salaryComparison'
import { getUserTempToken } from '../../pages/api/onboarding'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const RoleBenchmarked = () => {
  useRemoveBodyBorder()
  const [dashData, setDashdata] = useState()
  const [loading, setLoading] = useState(false)
  const [download, setDownload] = useState(false)
  const [name, setName] = useState<any>()
  const [initialLoading, setInitialLoading] = useState(false)
  const marketContentRef = useRef<HTMLDivElement>(null)

  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  useEffect(() => {
    setInitialLoading(true)
    getDashboarddata()
      .then((res: any) => setDashdata(res.data?.answersdata))
      .catch((err) => showToast(err.message))
      .finally(() => setInitialLoading(false))

    const loggedInuser: any = getLoggedInUser()
    if (loggedInuser) {
      const usera = loggedInuser && JSON.parse(loggedInuser)
      setName(
        CapitalizeFirstLetter(usera?.first_name) +
          ' ' +
          CapitalizeFirstLetter(usera?.last_name),
      )
    }
  }, [])

  const downloadPdf = async () => {
    if (!marketContentRef.current) {
      console.error('Market content reference not found')
      return
    }

    try {
      if (isDesktop) {
        // Desktop version - capture entire content
        const input = marketContentRef.current
        
        const canvas = await html2canvas(input, {
          width: input.scrollWidth,
          height: input.scrollHeight,
          scale: 2, // Higher scale for better quality
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff'
        })

        const imgWidth = 180 // Width of the image in the PDF
        const pageHeight = 297 // Height of an A4 page in mm
        const imgHeight = (canvas.height * imgWidth) / canvas.width
        const margin = 12 // Margin from the left
        const doc = new jsPDF('p', 'mm')
        
        // Adding text to the header
        doc.text(`${name ? name + "'s " : ''}Salary Benchmark Report`, 10, 10)

        const imgData = canvas.toDataURL('image/png')
        let heightLeft = imgHeight
        let position = margin + 10 // Start below the header

        // Add the first page
        doc.addImage(imgData, 'PNG', margin, position, imgWidth, Math.min(heightLeft, pageHeight - position - margin))
        heightLeft -= (pageHeight - position - margin)

        // Add remaining pages if content is too long
        while (heightLeft > 0) {
          doc.addPage()
          position = margin
          doc.addImage(imgData, 'PNG', margin, position, imgWidth, Math.min(heightLeft, pageHeight - margin * 2))
          heightLeft -= (pageHeight - margin * 2)
        }

        doc.save('Salary-Benchmark-Report.pdf')
      } else {
        // Mobile version - capture sections individually
        const sections = ['currentSalaryData', 'targetedSalaryData'] // IDs we'll add to MarketContent
        const pdf = new jsPDF('p', 'mm', 'a4')
        
        // Add header
        pdf.text(`${name ? name + "'s " : ''}Salary Benchmark Report`, 12, 12)

        for (let i = 0; i < sections.length; i++) {
          const element = document.getElementById(sections[i])
          if (element) {
            try {
              const canvas = await html2canvas(element, {
                scale: 2,
                useCORS: true,
                backgroundColor: '#ffffff'
              })
              const imgData = canvas.toDataURL('image/png')
              
              if (i > 0) pdf.addPage() // Add new page for subsequent sections
              
              // Adjust image positioning based on section
              const imgWidth = 180
              const imgHeight = (canvas.height * imgWidth) / canvas.width
              
              if (i === 0) {
                // First section - Current Salary Data
                pdf.addImage(imgData, 'PNG', 15, 20, imgWidth, imgHeight)
              } else {
                // Second section - Targeted Salary Data
                pdf.addImage(imgData, 'PNG', 15, 20, imgWidth, imgHeight)
              }
            } catch (error) {
              console.error('Error capturing section:', sections[i], error)
            }
          }
        }

        pdf.save('Salary-Benchmark-Report.pdf')
      }
    } catch (error) {
      console.error('Error generating PDF:', error)
      showToast('Failed to download PDF. Please try again.', 'error')
    }
  }

  const downloadInsight = () => {
    setDownload(true)
    setLoading(true)
    
    // Add delay to ensure DOM is ready
    setTimeout(() => {
      downloadPdf().then(() => {
        setLoading(false)
        setDownload(false)
      }).catch((error) => {
        console.error('Download failed:', error)
        setLoading(false)
        setDownload(false)
      })
    }, 1000)
  }

  return (
    <>
      <div className="border-bottom pb-3">
        <div className="act-flexVr justify-content-between pt-3 px-5">
          <HeadingComponent title="Your role. Benchmarked!" backButton={true} />
          <OverlayTrigger
            overlay={(props) => (
              <Tooltip {...props} className="onboardingTooltip">
                Your download will take a few minutes
              </Tooltip>
            )}
            delay={{ show: 250, hide: 250 }}
            show={download ? true : false}
            defaultShow={false}
            placement={isDesktop ? 'left' : 'bottom'}
          >
            <button
              className="act-btn act-border act-border-gray act-btndownload"
              onClick={downloadInsight}
              disabled={loading}
            >
              <span>Download Report</span>
              {loading ? (
                <span className="spinner-border spinner-border-sm" />
              ) : (
                <Image src={downloadIcon} alt="download icon" />
              )}
            </button>
          </OverlayTrigger>
        </div>
      </div>
      <div 
        ref={marketContentRef}
        className={`${styles['act-maincontent-wrap']} pt-md-3`}
      >
        <MarketContent download={download} />
        {initialLoading && <ModalOverlay />}
      </div>
    </>
  )
}

export default RoleBenchmarked