import React, { useEffect, useState, useRef } from 'react'
import styles from '../../Salarycomparison/RoleBenchmarked/benchmark.module.scss'
import { getLoggedInUser } from '../../pages/api/companiesLite'
import {
  CapitalizeFirstLetter,
  showToast,
  useRemoveBodyBorder,
  useWindowSize,
} from '../../Components/Common/Methods'
import Image from 'next/image'
// import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import MarketContent from '../../Salarycomparison/RoleBenchmarked/marketContent'
import HeadingComponent from '../../Companydashboard/Common/Title'
import { OverlayTrigger, Tooltip } from 'react-bootstrap'
import downloadIcon from '../../../public/images/svg/dashboard/download.svg'

import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { CommonContext } from '../../Components/Common/GlobalContext'
import {
  getSalaryComparisonById,
  shareSalaryReport,
} from '../../pages/api/salaryComparison'
import DownloadReportCard from '../../Salarycomparison/RoleBenchmarked/DownloadReportModal'
import { getUserTempToken } from '../../pages/api/onboarding'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'

const RoleBenchmarked = () => {
  useRemoveBodyBorder()

  const [loading, setLoading] = useState(false)
  const [download, setDownload] = useState(false)
  const [name, setName] = useState<any>()
  const [showDownloadCard, setShowDownloadCard] = useState(false)
  const marketContentRef = useRef<HTMLDivElement>(null)
  const downloadButtonRef = useRef<HTMLButtonElement>(null)
  const [salaryData, setSalaryData] = useState<any>(null)
  const [dataLoading, setDataLoading] = useState(true)
  const { userLoggedIn } = React.useContext(CommonContext)
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold

  useEffect(() => {
    const init = async () => {
      try {
        const loggedInUser: any = getLoggedInUser()
        if (loggedInUser) {
          const storedUserDetails: any = localStorage.getItem('userDetails')
          if (storedUserDetails) {
            try {
              const userDetails = JSON.parse(storedUserDetails)
              setName(
                CapitalizeFirstLetter(userDetails?.first_name || '') +
                  ' ' +
                  CapitalizeFirstLetter(userDetails?.last_name || ''),
              )
            } catch (error) {
              console.error('Failed to parse userDetails:', error)
            }
          }
        }
      } finally {
        // setInitialLoading(false) // stop loading after initialization
      }
    }

    init()
  }, [])

  // Fetch salary data in parent component
  useEffect(() => {
    const fetchSalaryData = async () => {
      try {
        setDataLoading(true)
        const comparisonId = localStorage.getItem('salaryCompId')
        let userTempId: string | null = null

        if (!userLoggedIn) {
          const tempToken = await getUserTempToken()
          userTempId = tempToken?.data?.data?.[0]?.user_temp_id || null
        }

        if (!comparisonId) {
          setDataLoading(false)
          return
        }

        const response = await getSalaryComparisonById(
          comparisonId,
          userTempId,
          userLoggedIn,
        )
        const { current_salary, expected_salary } = response?.data || {}

        setSalaryData({
          current_salary,
          expected_salary,
        })
      } catch (err) {
        console.error('Error fetching salary comparison:', err)
        showToast('Failed to load salary data', 'error')
      } finally {
        setDataLoading(false)
      }
    }

    fetchSalaryData()
  }, [userLoggedIn])

  // Download PDF locally
  const downloadPdfLocally = (
    pdfBlob: Blob,
    filename: string = 'Salary-Benchmark-Report.pdf',
  ) => {
    const url = URL.createObjectURL(pdfBlob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  // Main share function - uses minimal PDF for email
  // In your RoleBenchmarked component
  const handleShareReport = async (email: string) => {
    setLoading(true)

    try {
      const salaryCompId = localStorage.getItem('salaryCompId')
      if (!salaryCompId) {
        throw new Error('Salary comparison ID not found')
      }

      // Step 1: Generate the actual PDF (same as internal download)
      const pdfBlob = await generateFullPdf()

      // Step 2: Generate report ID and URL
      const reportId = `report_${Date.now()}_${Math.random()
        .toString(36)
        .substr(2, 9)}`
      const reportUrl = `${window.location.origin}/salary-report/${reportId}`

      // Step 3: Convert PDF blob to base64 for storage
      const pdfBase64 = await blobToBase64(pdfBlob)

      // Step 4: Store the actual PDF data
      const reportData = {
        id: reportId,
        salaryCompId: salaryCompId,
        userName: name,
        userEmail: email,
        generatedAt: new Date().toISOString(),
        pdfData: pdfBase64, // Store the actual PDF as base64
        fileName: `Salary-Benchmark-Report-${reportId}.pdf`,
      }

      // Store in localStorage
      localStorage.setItem(`report_${reportId}`, JSON.stringify(reportData))

      // Set expiration (24 hours)
      const expiration = Date.now() + 24 * 60 * 60 * 1000
      localStorage.setItem(`report_exp_${reportId}`, expiration.toString())

      console.log('Report URL:', reportUrl)

      // Step 5: Prepare share data
      const shareData = {
        entity_type: 'companies',
        sal_id: salaryCompId,
        email: email,
        report_link: reportUrl,
        // report_type: 'download_link'
      }

      // Step 6: Call share API
      const loggedInuser: any = getLoggedInUser()
      const userTempId = loggedInuser?.temp_id || null

      await shareSalaryReport(shareData, userTempId, userLoggedIn)

      // Step 7: Also download locally (same PDF)
      downloadPdfLocally(pdfBlob, 'Salary-Benchmark-Report.pdf')

      setShowDownloadCard(false)
      showToast(
        'Report downloaded and download link sent to your email!',
        'success',
      )
    } catch (error) {
      console.error('Share failed:', error)
      showToast('Failed to share report. Please try again.', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Helper function to convert blob to base64
  const blobToBase64 = (blob: Blob): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onloadend = () => {
        const base64 = (reader.result as string).split(',')[1]
        resolve(base64)
      }
      reader.onerror = reject
      reader.readAsDataURL(blob)
    })
  }

  // Your existing generateFullPdf function (keep it as is)
  const generateFullPdf = async (): Promise<Blob> => {
    return new Promise(async (resolve, reject) => {
      if (!marketContentRef.current) {
        reject(new Error('Market content reference not found'))
        return
      }

      try {
        const input = marketContentRef.current

        // Your existing PDF generation logic here
        const canvas = await html2canvas(input, {
          width: input.scrollWidth,
          height: input.scrollHeight,
          scale: 1.5,
          useCORS: true,
          allowTaint: false,
          backgroundColor: '#ffffff',
          logging: false,
          removeContainer: true,
        })

        const imgWidth = 180
        const pageHeight = 297
        const imgHeight = (canvas.height * imgWidth) / canvas.width
        const margin = 12
        const doc = new jsPDF('p', 'mm')

        doc.text(`${name ? name + "'s " : ''}Salary Benchmark Report`, 10, 10)

        const imgData = canvas.toDataURL('image/jpeg', 0.8)
        let heightLeft = imgHeight
        let position = margin + 10

        doc.addImage(
          imgData,
          'JPEG',
          margin,
          position,
          imgWidth,
          Math.min(heightLeft, pageHeight - position - margin),
        )
        heightLeft -= pageHeight - position - margin

        while (heightLeft > 0) {
          doc.addPage()
          position = margin
          doc.addImage(
            imgData,
            'JPEG',
            margin,
            position,
            imgWidth,
            Math.min(heightLeft, pageHeight - margin * 2),
          )
          heightLeft -= pageHeight - margin * 2
        }

        const pdfBlob = doc.output('blob')
        resolve(pdfBlob)
      } catch (error) {
        reject(error)
      }
    })
  }
  // Direct download function
  const downloadPdf = async () => {
    try {
      const fullPdfBlob = await generateFullPdf()
      downloadPdfLocally(fullPdfBlob)
    } catch (error) {
      console.error('Error generating PDF:', error)
      showToast('Failed to download PDF. Please try again.', 'error')
    }
  }

  const downloadInsight = () => {
    if (userLoggedIn) {
      setShowDownloadCard(!showDownloadCard)
    } else {
      setDownload(true)
      setLoading(true)

      setTimeout(() => {
        downloadPdf()
          .then(() => {
            setLoading(false)
            setDownload(false)
          })
          .catch((error) => {
            console.error('Download failed:', error)
            setLoading(false)
            setDownload(false)
          })
      }, 1000)
    }
  }

  const closeDownloadCard = () => {
    setShowDownloadCard(false)
  }

  return (
    <>
      <div className="border-bottom pb-3">
        <div
          className={`${styles.sub_heading} act-flexVr justify-content-between pt-3 position-relative`}
        >
          <HeadingComponent title="Your role. Benchmarked!" backButton={true} />
          <div className="position-relative">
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
                ref={downloadButtonRef}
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

            <DownloadReportCard
              isOpen={showDownloadCard}
              onClose={closeDownloadCard}
              onShare={handleShareReport}
              loading={loading}
              triggerRef={downloadButtonRef}
            />
          </div>
        </div>
      </div>
      <div
        ref={marketContentRef}
        className={`${styles['act-maincontent-wrap']} pt-md-3`}
      >
        <MarketContent
          download={download}
          salaryData={salaryData}
          dataLoading={dataLoading}
        />
      </div>
      {dataLoading && <ModalOverlay />}
    </>
  )
}

export default RoleBenchmarked
