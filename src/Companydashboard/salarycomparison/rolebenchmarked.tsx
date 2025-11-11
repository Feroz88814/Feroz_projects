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
  shareSalaryReportWithFile,
} from '../../pages/api/salaryComparison'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import EmailOverlay from '../../Salarycomparison/Common/EmailOverlay'
import { useDispatch } from 'react-redux'
import { clearUserEmail } from '../../stores/slices/salarySlice'
import { getUserTempToken } from '../../pages/api/onboarding'
import RouteGuard from '../../Salarycomparison/Common/RouteGuard'

const RoleBenchmarked = () => {
  useRemoveBodyBorder()

  const [loading, setLoading] = useState(false)
  const [name, setName] = useState<any>()
  const [download, setDownload] = useState(false)
  const [salaryData, setSalaryData] = useState<any>(null)
  const [dataLoading, setDataLoading] = useState(true)
  const [dataLoaded, setDataLoaded] = useState(false)
  const marketContentRef = useRef<HTMLDivElement>(null)
  const downloadButtonRef = useRef<HTMLButtonElement>(null)
  const [autoSendingReport, setAutoSendingReport] = useState(false)
  const [autoSendStatus, setAutoSendStatus] = useState<
    'idle' | 'sending' | 'success' | 'error'
  >('idle')
  const { userLoggedIn } = React.useContext(CommonContext)
  const { width } = useWindowSize()
  const desktopWidthThreshold = 768
  const isDesktop = width >= desktopWidthThreshold
  const [userType, setUserType] = React.useState<string | null>(null)
  const dispatch = useDispatch()
  const [userTempId, setUserTempId] = useState<string | null>(null)

  React.useEffect(() => {
    const type = localStorage.getItem('pathName')
    setUserType(type || 'executives')
  }, [])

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
        // setInitialLoading(false)
      }
    }

    init()
  }, [])

  useEffect(() => {
    const getUserTempId = async () => {
      if (!userLoggedIn) {
        try {
          const storedUserTempId = localStorage.getItem('userTempId')

          if (storedUserTempId) {
            console.log(
              'RoleBenchmarked - Using stored userTempId from localStorage:',
              storedUserTempId,
            )
            setUserTempId(storedUserTempId)
            return
          }

          const tempToken = await getUserTempToken()
          const tempId = tempToken?.data?.data?.[0].user_temp_id

          setUserTempId(tempId)
        } catch (tokenError) {
          console.error('Error getting temp token:', tokenError)
          setUserTempId(null)
        }
      }
    }

    getUserTempId()
  }, [userLoggedIn])

  useEffect(() => {
    const fetchSalaryData = async () => {
      try {
        setDataLoading(true)
        setDataLoaded(false)
        const comparisonId = localStorage.getItem('salaryCompId')

        if (!comparisonId) {
          console.error('No salary comparison ID found in localStorage')
          setDataLoading(false)
          setDataLoaded(true)
          return
        }

        console.log('Fetching salary data with:', {
          comparisonId,
          userLoggedIn,
          userTempId,
        })

        const response = await getSalaryComparisonById(
          comparisonId,
          userTempId,
          userLoggedIn,
        )

        console.log('Salary API response:', response)

        if (!response?.data) {
          throw new Error('Invalid response from server - no data received')
        }

        const { current_salary, expected_salary } = response.data

        const hasValidData = current_salary || expected_salary

        if (!hasValidData) {
          console.warn('No salary data found in API response')
        }

        const salaryDataToSet = {
          current_salary: current_salary || {},
          expected_salary: expected_salary || {},
        }

        console.log('Setting salary data:', salaryDataToSet)
        setSalaryData(salaryDataToSet)
        setDataLoaded(true)
      } catch (err) {
        console.error('Error fetching salary comparison:', err)
        showToast('Failed to load salary data. Please try again.', 'error')
        setSalaryData({
          current_salary: {},
          expected_salary: {},
        })
        setDataLoaded(true)
      } finally {
        setDataLoading(false)
      }
    }

    if (userLoggedIn || (!userLoggedIn && userTempId)) {
      fetchSalaryData()
    }
  }, [userLoggedIn, userTempId])

  const getUserDetails = () => {
    try {
      const userDetailsStr = localStorage.getItem('userDetails')
      if (!userDetailsStr) return null
      return JSON.parse(userDetailsStr)
    } catch (err) {
      console.error('Error parsing userDetails:', err)
      return null
    }
  }

  // Auto-send report after payment - Simplified logic
  useEffect(() => {
    const autoSendReportAfterPayment = async () => {
      if (typeof window === 'undefined') return

      const wasRedirectedFromPayment = sessionStorage.getItem(
        'redirectedFromPayment',
      )
      const userEmailForAutoSend = sessionStorage.getItem(
        'userEmailForNotification',
      )

      const canAutoSend =
        wasRedirectedFromPayment &&
        !dataLoading &&
        dataLoaded &&
        salaryData &&
        userEmailForAutoSend // Only auto-send if user entered email during payment

      if (!canAutoSend) return

      try {
        setAutoSendingReport(true)
        setAutoSendStatus('sending')

        const finalEmail = userEmailForAutoSend

        if (!finalEmail) {
          throw new Error('No email address found for sending report')
        }

        console.log('Starting auto-send process:', {
          email: finalEmail,
          userTempId,
          emailSource: 'manual_entry',
        })

        await new Promise((res) => setTimeout(res, 4000))

        // Generate PDF
        console.log('Generating PDF...')
        const pdfBlob = await generateFullPdf()
        console.log('PDF generated successfully')

        const salaryCompId = localStorage.getItem('salaryCompId')
        if (!salaryCompId) throw new Error('Salary comparison ID not found')

        const reportId = `auto_report_${Date.now()}_${Math.random()
          .toString(36)
          .slice(2, 9)}`

        // Convert blob to File object for form data
        const pdfFile = new File(
          [pdfBlob],
          `Salary-Benchmark-Report-${reportId}.pdf`,
          {
            type: 'application/pdf',
          },
        )

        // Get user name
        let userName = name
        if (userLoggedIn) {
          const userDetails = getUserDetails()
          if (userDetails) {
            userName = userDetails.first_name
              ? `${CapitalizeFirstLetter(
                  userDetails.first_name,
                )} ${CapitalizeFirstLetter(userDetails.last_name || '')}`.trim()
              : userName
          }
        }

        // Create FormData object
        const formData = new FormData()
        formData.append('report_link', pdfFile)
        formData.append('entity_type', 'companies')
        formData.append('sal_id', salaryCompId)
        formData.append('email', finalEmail)
        formData.append('report_type', 'auto_send')
        formData.append('auto_generated', 'true')
        formData.append('user_name', userName)
        formData.append('report_id', reportId)

        console.log('Sending report with file via API:', {
          userTempId,
          salaryCompId,
          userLoggedIn,
          email: finalEmail,
          fileSize: pdfFile.size,
          fileName: pdfFile.name,
        })

        await shareSalaryReportWithFile(formData, userTempId, userLoggedIn)

        // Download locally as backup
        downloadPdfLocally(pdfBlob, 'Salary-Benchmark-Report.pdf')
        console.log('Report auto-sent successfully with file attachment')
        setAutoSendStatus('success')
        showToast(
          `Report has been generated and sent to ${finalEmail}`,
          'success',
        )
      } catch (error) {
        console.error('Auto-send failed:', error)
        setAutoSendStatus('error')
        showToast(
          'Failed to auto-send report. You can download it manually.',
          'warning',
        )
      } finally {
        setAutoSendingReport(false)
        sessionStorage.removeItem('redirectedFromPayment')
        sessionStorage.removeItem('userEmailForNotification')
        dispatch(clearUserEmail())
      }
    }

    if (dataLoaded && !dataLoading && salaryData) autoSendReportAfterPayment()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    dataLoaded,
    dataLoading,
    salaryData,
    userLoggedIn,
    dispatch,
    name,
    userType,
    userTempId,
  ])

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

  // Generate PDF function with mobile responsive support
  const generateFullPdf = async (): Promise<Blob> => {
    if (isDesktop) {
      return generateDesktopPdf()
    } else {
      return generateMobilePdf()
    }
  }

  // Desktop PDF generation
  const generateDesktopPdf = async (): Promise<Blob> => {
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
          await new Promise((resolve) => setTimeout(resolve, 2000))
        }

        // Check again after waiting
        if (input.scrollHeight === 0) {
          reject(new Error('Market content is still empty after waiting'))
          return
        }

        console.log('Generating PDF from content with dimensions:', {
          width: input.scrollWidth,
          height: input.scrollHeight,
        })

        const charts = input.querySelectorAll(
          '.chart, canvas, [class*="chart"], [class*="graph"]',
        )
        console.log(`Found ${charts.length} chart elements`)
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const canvas = await html2canvas(input, {
          width: input.scrollWidth,
          height: input.scrollHeight,
          scale: 2,
          useCORS: true,
          allowTaint: true,
          backgroundColor: '#ffffff',
          logging: false,
          removeContainer: true,
          onclone: (clonedDoc) => {
            console.log('Onclone called - preparing charts for capture')

            const images = clonedDoc.querySelectorAll('img')
            images.forEach((img) => {
              if (!img.complete) {
                img.addEventListener('load', () => {
                  console.log('Image loaded in clone')
                })
              }
            })

            const style = clonedDoc.createElement('style')
            style.textContent = `
              .chart, canvas, [class*="chart"], [class*="graph"] {
                opacity: 1 !important;
                visibility: visible !important;
                display: block !important;
              }
              * {
                -webkit-print-color-adjust: exact !important;
                color-adjust: exact !important;
              }
            `
            clonedDoc.head.appendChild(style)
          },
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

  // Mobile PDF generation - Capture sections individually
  const generateMobilePdf = async (): Promise<Blob> => {
    return new Promise(async (resolve, reject) => {
      try {
        const sections = ['currentSalaryData', 'targetedSalaryData']
        const pdf = new jsPDF('p', 'mm', 'a4')

        // Add header
        pdf.text(`${name ? name + "'s " : ''}Salary Benchmark Report`, 12, 12)

        let hasContent = false

        for (let i = 0; i < sections.length; i++) {
          const element = document.getElementById(sections[i])
          if (!element) {
            console.warn(`Section ${sections[i]} not found, trying fallback...`)
            continue
          }

          try {
            const canvas = await html2canvas(element, {
              scale: 2,
              useCORS: true,
              allowTaint: true,
              backgroundColor: '#ffffff',
              logging: false,
            })

            const imgData = canvas.toDataURL('image/jpeg', 0.8)

            // Add new page for each section except the first one
            if (i > 0 && hasContent) {
              pdf.addPage()
            }

            // Calculate dimensions for mobile layout
            const imgWidth = 180
            const imgHeight = (canvas.height * imgWidth) / canvas.width
            const pageHeight = 297
            const margin = 12

            // Adjust positioning based on section
            let yPosition = i === 0 ? 20 : 12

            if (imgHeight > pageHeight - yPosition - margin) {
              // If image is too tall, scale it down
              const scaleFactor = (pageHeight - yPosition - margin) / imgHeight
              const scaledWidth = imgWidth * scaleFactor
              const scaledHeight = imgHeight * scaleFactor

              pdf.addImage(
                imgData,
                'JPEG',
                (210 - scaledWidth) / 2,
                yPosition,
                scaledWidth,
                scaledHeight,
              )
            } else {
              // Center the image on the page
              pdf.addImage(
                imgData,
                'JPEG',
                (210 - imgWidth) / 2,
                yPosition,
                imgWidth,
                imgHeight,
              )
            }

            hasContent = true
          } catch (error) {
            console.error(`Error capturing section ${sections[i]}:`, error)
          }
        }

        // Fallback if no sections were captured
        if (!hasContent) {
          console.log('No sections captured, using fallback method')
          await captureMainContentAsSections(pdf)
        }

        const pdfBlob = pdf.output('blob')
        resolve(pdfBlob)
      } catch (error) {
        reject(error)
      }
    })
  }

  // Fallback method for mobile PDF generation
  const captureMainContentAsSections = async (pdf: jsPDF): Promise<void> => {
    if (!marketContentRef.current) {
      throw new Error('Market content reference not found')
    }

    const mainContent = marketContentRef.current

    // Try to find sections with common class names
    const sections = mainContent.querySelectorAll(
      '[class*="section"], [class*="card"], [class*="container"], .act-thumbnail-group',
    )

    console.log(`Found ${sections.length} sections to capture`)

    if (sections.length === 0) {
      // If no sections found, capture the entire content
      console.log('No sections found, capturing entire content')
      const canvas = await html2canvas(mainContent, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff',
      })

      const imgData = canvas.toDataURL('image/jpeg', 0.8)
      const imgWidth = 180
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      const pageHeight = 297
      const margin = 12

      let heightLeft = imgHeight
      let position = 20

      pdf.addImage(
        imgData,
        'JPEG',
        margin,
        position,
        imgWidth,
        Math.min(heightLeft, pageHeight - position - margin),
      )
      heightLeft -= pageHeight - position - margin

      while (heightLeft > 0) {
        pdf.addPage()
        position = margin
        pdf.addImage(
          imgData,
          'JPEG',
          margin,
          position,
          imgWidth,
          Math.min(heightLeft, pageHeight - margin * 2),
        )
        heightLeft -= pageHeight - margin * 2
      }
    } else {
      // Capture each section individually
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i] as HTMLElement
        try {
          const canvas = await html2canvas(section, {
            scale: 2,
            useCORS: true,
            allowTaint: true,
            backgroundColor: '#ffffff',
          })

          const imgData = canvas.toDataURL('image/jpeg', 0.8)

          if (i > 0) {
            pdf.addPage()
          }

          const imgWidth = 160 // Slightly smaller for mobile
          const imgHeight = (canvas.height * imgWidth) / canvas.width

          // Center on page
          pdf.addImage(
            imgData,
            'JPEG',
            (210 - imgWidth) / 2,
            15,
            imgWidth,
            imgHeight,
          )
        } catch (sectionError) {
          console.error(`Error capturing section ${i}:`, sectionError)
          continue
        }
      }
    }
  }

  const downloadPdf = async () => {
    try {
      if (!dataLoaded || dataLoading) {
        showToast('Please wait for data to load before downloading', 'warning')
        return
      }

      const fullPdfBlob = await generateFullPdf()
      downloadPdfLocally(fullPdfBlob)
    } catch (error) {
      console.error('Error generating PDF:', error)
      showToast('Failed to download PDF. Please try again.', 'error')
    }
  }

  const downloadInsight = () => {
    if (!dataLoaded || dataLoading) {
      showToast('Please wait for data to finish loading', 'warning')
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

  const getTitle = () => {
    if (userType === 'executives' && !userLoggedIn) {
      return 'Your result is here, see where you stand!'
    }
    return 'Your role. Benchmarked!'
  }

  return (
    <>
      <RouteGuard>
        <div className="border-bottom pb-3">
          <div
            className={`${styles.sub_heading} act-flexVr justify-content-between pt-3 position-relative`}
          >
            <HeadingComponent title={getTitle()} backButton={true} />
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
                  disabled={loading || dataLoading || !dataLoaded}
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
      </RouteGuard>
    </>
  )
}

export default RoleBenchmarked
