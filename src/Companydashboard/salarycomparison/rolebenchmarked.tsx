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
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import EmailOverlay from '../../Salarycomparison/Common/EmailOverlay'

const RoleBenchmarked = () => {
  useRemoveBodyBorder()

  const [loading, setLoading] = useState(false)
  const [download, setDownload] = useState(false)
  const [name, setName] = useState<any>()
  const marketContentRef = useRef<HTMLDivElement>(null)
  const downloadButtonRef = useRef<HTMLButtonElement>(null)
  const [salaryData, setSalaryData] = useState<any>(null)
  const [dataLoading, setDataLoading] = useState(true)
  const [dataLoaded, setDataLoaded] = useState(false)
  const [autoSendingReport, setAutoSendingReport] = useState(false)
  const [autoSendStatus, setAutoSendStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')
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

  // Fetch salary data in parent component - ONLY FOR EXISTING USERS
  useEffect(() => {
    const fetchSalaryData = async () => {
      try {
        setDataLoading(true)
        setDataLoaded(false)
        const comparisonId = localStorage.getItem('salaryCompId')

        if (!comparisonId) {
          setDataLoading(false)
          setDataLoaded(true)
          return
        }

        // Only fetch data for logged-in users (existing users)
        if (!userLoggedIn) {
          console.log('User not logged in, skipping data fetch')
          setDataLoading(false)
          setDataLoaded(true)
          return
        }

        const response = await getSalaryComparisonById(
          comparisonId,
          null, // No temp ID needed for existing users
          userLoggedIn,
        )
        const { current_salary, expected_salary } = response?.data || {}

        setSalaryData({
          current_salary,
          expected_salary,
        })
        setDataLoaded(true)
      } catch (err) {
        console.error('Error fetching salary comparison:', err)
        showToast('Failed to load salary data', 'error')
        setDataLoaded(true)
      } finally {
        setDataLoading(false)
      }
    }

    fetchSalaryData()
  }, [userLoggedIn])

  // Auto-send report after payment - FOR EXISTING USERS ONLY
  useEffect(() => {
    const autoSendReportAfterPayment = async () => {
      if (typeof window === 'undefined') return

      const wasRedirectedFromPayment = sessionStorage.getItem(
        'redirectedFromPayment',
      )
      const userEmailForAutoSend = sessionStorage.getItem(
        'userEmailForNotification',
      )
      // Only for existing users who completed payment
      const canAutoSend =
        wasRedirectedFromPayment &&
        !dataLoading &&
        dataLoaded &&
        salaryData &&
        (userLoggedIn || (!userLoggedIn && userEmailForAutoSend))

      if (!canAutoSend) return

      try {
        setAutoSendingReport(true)
        setAutoSendStatus('sending')

        console.log('Starting auto-send process for existing user:', {
          userType: 'companies',
          userLoggedIn,
        })

        await new Promise((res) => setTimeout(res, 3000))

        // Generate PDF
        console.log('Generating PDF...')
        const pdfBlob = await generateFullPdf()
        console.log('PDF generated successfully')

        const salaryCompId = localStorage.getItem('salaryCompId')
        if (!salaryCompId) throw new Error('Salary comparison ID not found')

        const reportId = `auto_report_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`
        const reportUrl = `${window.location.origin}/salary-report/${reportId}`
        const pdfBase64 = await blobToBase64(pdfBlob)

        // Get user details for existing users
        let userName = name
        let userEmail = userEmailForAutoSend

        // Get user email from userDetails
        try {
          const userDetailsStr = localStorage.getItem('userDetails')
          if (userDetailsStr) {
            const userDetails = JSON.parse(userDetailsStr)
            userName = userDetails.first_name
              ? `${CapitalizeFirstLetter(
                  userDetails.first_name,
                )} ${CapitalizeFirstLetter(userDetails.last_name || '')}`.trim()
              : userName
            userEmail = userDetails.user_email || userDetails.email || ''
          }
        } catch (error) {
          console.error('Error parsing userDetails:', error)
        }

        // Store report locally
        const reportData = {
          id: reportId,
          salaryCompId,
          userName,
          userEmail,
          generatedAt: new Date().toISOString(),
          pdfData: pdfBase64,
          fileName: `Salary-Benchmark-Report-${reportId}.pdf`,
        }
        localStorage.setItem(`report_${reportId}`, JSON.stringify(reportData))

        // Prepare data to send
        const shareData = {
          entity_type: 'companies',
          sal_id: salaryCompId,
          email: userEmailForAutoSend || '',
          report_link: reportUrl,
          report_type: 'auto_send',
          auto_generated: true,
        }

        console.log('Sending report via API for existing user:', {
          salaryCompId,
          userEmail,
        })

        // For existing users, get user_id from userDetails
        let userTempId = null
        try {
          const userDetailsStr = localStorage.getItem('userDetails')
          if (userDetailsStr) {
            const userDetails = JSON.parse(userDetailsStr)
            userTempId = userDetails.user_id || userDetails.temp_id || null
          }
        } catch (error) {
          console.error('Error getting user temp ID:', error)
        }

        await shareSalaryReport(shareData, userTempId, userLoggedIn)

        // Download and notify
        downloadPdfLocally(pdfBlob, 'Salary-Benchmark-Report.pdf')
        console.log('Report auto-sent successfully for existing user')
        setAutoSendStatus('success')
        showToast(
          'Report has been generated and is ready for download!',
          'success',
        )
      } catch (error) {
        console.error('Auto-send failed:', error)
        setAutoSendStatus('error')
        showToast(
          'Failed to generate report. You can download it manually.',
          'warning',
        )
      } finally {
        setAutoSendingReport(false)
        sessionStorage.removeItem('redirectedFromPayment')
        sessionStorage.removeItem('userEmailForNotification')
      }
    }

    if (dataLoaded && !dataLoading && salaryData) autoSendReportAfterPayment()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataLoaded, dataLoading, salaryData, userLoggedIn, name])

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

  // Generate PDF function
  const generateFullPdf = async (): Promise<Blob> => {
    return new Promise(async (resolve, reject) => {
      if (!marketContentRef.current) {
        reject(new Error('Market content reference not found'))
        return
      }

      try {
        const input = marketContentRef.current

        // Additional check to ensure content is rendered
        if (input.scrollHeight === 0) {
          console.warn('Market content appears empty, waiting a bit more...')
          await new Promise((resolve) => setTimeout(resolve, 1000))
        }

        // Check again after waiting
        if (input.scrollHeight === 0) {
          reject(new Error('Market content is still empty after waiting'))
          return
        }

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

  // DIRECT DOWNLOAD FOR EXISTING USERS
  const downloadInsight = () => {
    // Prevent download if data isn't loaded
    if (!dataLoaded || dataLoading) {
      showToast('Please wait for data to finish loading', 'warning')
      return
    }

    // Only allow download for logged-in users
    if (!userLoggedIn) {
      showToast('Please log in to download the report', 'warning')
      return
    }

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
                  {dataLoading
                    ? 'Loading data...'
                    : 'Your download will take a few minutes'}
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
                disabled={
                  loading || dataLoading || !dataLoaded || !userLoggedIn
                }
              >
                <span>
                  {dataLoading ? 'Loading Data...' : 'Download Report'}
                </span>
                {loading ? (
                  <span className="spinner-border spinner-border-sm" />
                ) : (
                  <Image src={downloadIcon} alt="download icon" />
                )}
              </button>
            </OverlayTrigger>
          </div>
        </div>
      </div>
      <div
        ref={marketContentRef}
        className={`${styles['act-maincontent-wrap']} pt-md-3`}
        style={{
          opacity: dataLoading ? 0.5 : 1,
          transition: 'opacity 0.3s ease',
          minHeight: dataLoading ? '400px' : 'auto',
        }}
      >
        <MarketContent
          download={download}
          salaryData={salaryData}
          dataLoading={dataLoading}
        />
      </div>
      <EmailOverlay
        isOpen={autoSendingReport}
        status={autoSendStatus}
        userEmail={
          typeof window !== 'undefined'
            ? sessionStorage.getItem('userEmailForNotification') || undefined
            : undefined
        }
      />
      {dataLoading && <ModalOverlay />}
    </>
  )
}

export default RoleBenchmarked
