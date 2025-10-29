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
  // shareSalaryReport,
  shareSalaryReportWithFile,
} from '../../pages/api/salaryComparison'
import ModalOverlay from '../../Onboarding/Common/screenOverlay'
import EmailOverlay from '../../Salarycomparison/Common/EmailOverlay'
import { useDispatch } from 'react-redux'
import { clearUserEmail } from '../../stores/slices/salarySlice'
import { getUserTempToken } from '../../pages/api/onboarding'
const RoleBenchmarked = () => {
  useRemoveBodyBorder()

  const [loading, setLoading] = useState(false)
  const [name, setName] = useState<any>()
  // const [showDownloadCard, setShowDownloadCard] = useState(false)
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
        // setInitialLoading(false) // stop loading after initialization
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
              'RoleBenchmarked - Using stored userTempId from localStorage (from MainForm):',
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

        // Validate that we have actual salary data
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
        // Set empty data structure to prevent crashes
        setSalaryData({
          current_salary: {},
          expected_salary: {},
        })
        setDataLoaded(true)
      } finally {
        setDataLoading(false)
      }
    }

    // Only fetch salary data if we have userTempId for non-logged-in users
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

  // Auto-send report after payment - USE SAME userTempId
// Auto-send report after payment - USE SAME userTempId
useEffect(() => {
  const autoSendReportAfterPayment = async () => {
    if (typeof window === 'undefined') return

    const wasRedirectedFromPayment = sessionStorage.getItem(
      'redirectedFromPayment',
    )
    const userEmailForAutoSend = sessionStorage.getItem(
      'userEmailForNotification',
    )
    
    // Check if we have saved card email from payment
    const savedCardEmailFromPayment = sessionStorage.getItem(
      'savedCardEmailFromPayment'
    )

    const canAutoSend =
      wasRedirectedFromPayment &&
      !dataLoading &&
      dataLoaded &&
      salaryData &&
      (userLoggedIn || (!userLoggedIn && userEmailForAutoSend && userTempId))

    if (!canAutoSend) return

    try {
      setAutoSendingReport(true)
      setAutoSendStatus('sending')

      // DETERMINE EMAIL BASED ON USER TYPE AND PAYMENT METHOD
      let finalEmail = ''

      if (userLoggedIn) {
        if (userEmailForAutoSend) {
          finalEmail = userEmailForAutoSend
          console.log('Logged-in user - Using manually entered email:', finalEmail)
        }
        // SCENARIO 2: Logged-in user with saved card payment
        else if (savedCardEmailFromPayment) {
          finalEmail = savedCardEmailFromPayment
          console.log('Logged-in user - Using saved card email:', finalEmail)
        }
        // SCENARIO 3: Logged-in user fallback - get from user details
        else {
          const userDetails = getUserDetails()
          finalEmail = userDetails?.user_email || ''
        }
      } else {

        finalEmail = userEmailForAutoSend || ''
        console.log('New user - Using manually entered email:', finalEmail)
      }

      if (!finalEmail) {
        throw new Error('No email address found for sending report')
      }

      console.log('Starting auto-send process:', {
        userType: userLoggedIn ? 'logged-in' : 'new-user',
        email: finalEmail,
        userTempId,
        emailSource: userLoggedIn 
          ? (userEmailForAutoSend ? 'manual_entry' : 
             savedCardEmailFromPayment ? 'saved_card' : 'user_details')
          : 'manual_entry'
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

      // Convert blob to File object for form data
      const pdfFile = new File(
        [pdfBlob],
        `Salary-Benchmark-Report-${reportId}.pdf`,
        {
          type: 'application/pdf',
        },
      )

      // Resolve user info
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

      // Add the PDF file
      formData.append('report_link', pdfFile)

      // Add other data as fields
      formData.append(
        'entity_type',
       'companies',
      )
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
        userLoggedIn
          ? 'Failed to generate report. You can download it manually.'
          : 'Failed to auto-send report. You can download it manually.',
        'warning',
      )
    } finally {
      setAutoSendingReport(false)
      sessionStorage.removeItem('redirectedFromPayment')
      sessionStorage.removeItem('userEmailForNotification')
      sessionStorage.removeItem('savedCardEmailFromPayment')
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



  // Generate PDF function with better timing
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

        console.log('Generating PDF from content with dimensions:', {
          width: input.scrollWidth,
          height: input.scrollHeight,
        })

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

  // Main share function - ALSO USE SAME userTempId
  // const handleShareReport = async (email: string) => {
  //   setLoading(true)

  //   try {
  //     const salaryCompId = localStorage.getItem('salaryCompId')
  //     if (!salaryCompId) {
  //       throw new Error('Salary comparison ID not found')
  //     }

  //     const pdfBlob = await generateFullPdf()

  //     const reportId = `report_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  //     const reportUrl = `${window.location.origin}/salary-report/${reportId}`

  //     const pdfBase64 = await blobToBase64(pdfBlob)

  //     const reportData = {
  //       id: reportId,
  //       salaryCompId: salaryCompId,
  //       userName: name,
  //       userEmail: email,
  //       generatedAt: new Date().toISOString(),
  //       pdfData: pdfBase64,
  //       fileName: `Salary-Benchmark-Report-${reportId}.pdf`,
  //     }

  //     localStorage.setItem(`report_${reportId}`, JSON.stringify(reportData))

  //     const expiration = Date.now() + 24 * 60 * 60 * 1000
  //     localStorage.setItem(`report_exp_${reportId}`, expiration.toString())

  //     const shareData = {
  //       entity_type: userType && !userLoggedIn ? userType : 'executives',
  //       sal_id: salaryCompId,
  //       email: email,
  //       report_link: reportUrl,
  //       report_type: 'download_link',
  //     }

  //     // FIX: Use the SAME userTempId logic for manual sharing
  //     let finalUserTempId = null

  //     if (userLoggedIn) {
  //       const loggedInuser: any = getLoggedInUser()
  //       finalUserTempId = loggedInuser?.temp_id || null
  //     } else {
  //       // For non-logged-in users, use the stored userTempId (SAME as makePayment)
  //       finalUserTempId = localStorage.getItem('userTempId') || userTempId
  //     }

  //     console.log('Manual share - Using SAME userTempId:', finalUserTempId)

  //     await shareSalaryReport(shareData, finalUserTempId, userLoggedIn)

  //     downloadPdfLocally(pdfBlob, 'Salary-Benchmark-Report.pdf')

  //     // setShowDownloadCard(false)
  //     showToast(
  //       'Report downloaded and download link sent to your email!',
  //       'success',
  //     )
  //   } catch (error) {
  //     console.error('Share failed:', error)
  //     showToast('Failed to share report. Please try again.', 'error')
  //   } finally {
  //     setLoading(false)
  //   }
  // }

  const downloadPdf = async () => {
    try {
      // Ensure data is loaded before attempting download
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
    // Prevent download if data isn't loaded
    if (!dataLoaded || dataLoading) {
      showToast('Please wait for data to finish loading', 'warning')
      return
    }

    // DIRECT DOWNLOAD FOR ALL USERS - No email popup needed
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

  // const closeDownloadCard = () => {
  //   setShowDownloadCard(false)
  //   setLoading(false)
  // }

  const getTitle = () => {
    if (userType === 'executives' && !userLoggedIn) {
      return 'Your result is here, see where you stand!'
    }
    return 'Your role. Benchmarked!'
  }

  return (
    <>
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

            {/* COMMENTED OUT - No email popup needed since we auto-send email */}
            {/* <DownloadReportCard
              isOpen={showDownloadCard}
              onClose={closeDownloadCard}
              onShare={handleShareReport}
              loading={loading}
              triggerRef={downloadButtonRef}
            /> */}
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
