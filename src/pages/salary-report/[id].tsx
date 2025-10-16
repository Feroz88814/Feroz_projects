import { useRouter } from 'next/router';
import { useEffect, useState } from 'react';

const SalaryReportPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [status, setStatus] = useState('Preparing your download...');
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (id) {
      downloadReport(id as string);
    }
  }, [id]);

  // Simulate progress updates
  useEffect(() => {
    if (loading) {
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval);
            return 90;
          }
          return prev + 10;
        });
      }, 300);

      return () => clearInterval(progressInterval);
    }
  }, [loading]);

  const downloadReport = async (reportId: string) => {
    try {
      setStatus('Retrieving report...');
      setProgress(25);
      
      // Get report data from localStorage
      const reportDataStr = localStorage.getItem(`report_${reportId}`);
      if (!reportDataStr) {
        setError('Report not found or may have expired. Please generate a new report from the application.');
        setLoading(false);
        return;
      }

      const reportData = JSON.parse(reportDataStr);
      
      if (!reportData.pdfData) {
        setError('Report data is corrupted. Please generate a new report.');
        setLoading(false);
        return;
      }

      setStatus('Processing document...');
      setProgress(60);
      
      // Convert base64 back to blob
      const byteCharacters = atob(reportData.pdfData);
      const byteNumbers = new Array(byteCharacters.length);
      for (let i = 0; i < byteCharacters.length; i++) {
        byteNumbers[i] = byteCharacters.charCodeAt(i);
      }
      const byteArray = new Uint8Array(byteNumbers);
      const pdfBlob = new Blob([byteArray], { type: 'application/pdf' });
      
      setStatus('Starting download...');
      setProgress(85);
      
      // Create download link
      const url = URL.createObjectURL(pdfBlob);
      const link = document.createElement('a');
      link.href = url;
      link.download = reportData.fileName || `Salary-Report-${reportId}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setStatus('Download complete!');
      setProgress(100);
      
      // Close window after download (original 2-second delay)
      setTimeout(() => {
        if (window.history.length > 1) {
          router.back();
        } else {
          window.close();
        }
      }, 2000);

    } catch (err) {
      console.error('Download error:', err);
      setError('Failed to download report. Please try again or contact support.');
      setLoading(false);
    }
  };

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-auto mt-5">
          {/* Animated Icon */}
          <div className="d-flex justify-content-center mb-6">
            <div className="relative">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <svg width={60} height={60} className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11v5m0 0l2-2m-2 2l-2-2m4-8V6a2 2 0 00-2-2H8a2 2 0 00-2 2v1m8 0h4a2 2 0 012 2v8a2 2 0 01-2 2H6a2 2 0 01-2-2V9a2 2 0 012-2h4" />
                </svg>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mb-6 text-center">
            <div className="flex justify-between text-sm text-gray-600 mb-2">
              <span>Download Progress</span>&nbsp;
              <span>{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/* Content */}
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Preparing Your Report</h2>
            <p className="text-gray-600 mb-4">{status}</p>
            <p className="text-sm text-gray-500">
              Your salary benchmark report is being prepared for download...
            </p>
          </div>

          {/* Loading Dots */}
          <div className="flex justify-center mt-6">
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error State
  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-auto mt-5 text-center">
          {/* Error Icon */}
          <div className="d-flex justify-content-around mt-5">
            <div className="w-20 text-danger h-20 bg-red-100 rounded-full flex items-center justify-center">
              <svg width={60} height={60} className="w-10 h-10 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>

          {/* Content */}
          <h1 className="text-2xl font-bold text-gray-800 mb-3 text-danger mt-3">Download Failed</h1>
          <p className="text-gray-600 mb-6 leading-relaxed">{error}</p>

          {/* Action Buttons */}
          <div className="d-flex justify-content-center gap-3 mt-4">
            <button 
              onClick={() => window.close()}
              className="act-btn act-border-pri-info"
            >
              Close Window
            </button>
            <button 
              onClick={() => window.location.reload()}
              className="act-btn act-btn-primary"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Success State
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md w-full mx-auto text-center">
        {/* Success Icon */}
        <div className="d-flex justify-content-center">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
            <svg width={60} height={60} className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
        </div>

        {/* Content */}
        <h1 className="text-2xl font-bold text-gray-800 mb-3">Download Complete!</h1>
        <p className="text-gray-600 mb-4">
          Your salary benchmark report has been downloaded successfully.
        </p>
        
        {/* Additional Info */}
        <div className="bg-blue-50 rounded-lg p-4 mb-6">
          <div className="flex items-center justify-center text-sm text-blue-700">
            <svg width={60} height={60} className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Check your downloads folder for the PDF file
          </div>
        </div>

        {/* Auto-close Countdown */}
        <div className="text-sm text-gray-500 mb-6">
          This window will close automatically in <span className="font-semibold text-gray-700">2 seconds</span>...
        </div>

        {/* Manual Close Button */}
        <button 
          onClick={() => window.close()}
          className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-200 transform hover:scale-105 w-full"
        >
          Close Window Now
        </button>
      </div>
    </div>
  );
};

export default SalaryReportPage;