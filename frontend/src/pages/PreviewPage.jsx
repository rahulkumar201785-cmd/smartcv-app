import { useParams, useNavigate, Link } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Printer, Share2, Lock, Globe } from 'lucide-react'
import ResumePreview from '../components/ResumePreview'

export default function PreviewPage() {
  const { resumeId } = useParams()
  const navigate = useNavigate()
  const { resumes, currentResume, loadResume } = useResume()
  const printRef = useRef()

  const resume = resumes.find(r => r.id === parseInt(resumeId)) || currentResume

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-gray-500 hover:text-gray-700 flex items-center gap-1">
                <ArrowLeft size={18} /> Back to Dashboard
              </Link>
            </div>
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors border border-gray-200">
                <Lock size={16} /> Private
              </button>
              <button 
                onClick={handlePrint}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-primary-600 text-white hover:bg-primary-700 transition-colors"
              >
                <Download size={16} /> Download PDF
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Resume Preview */}
      <div className="max-w-4xl mx-auto px-4 py-8 print:p-0">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-lg print:shadow-none"
        >
          <ResumePreview resume={resume} />
        </motion.div>
      </div>
    </div>
  )
}
