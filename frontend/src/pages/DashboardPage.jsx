import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useResume } from '../context/ResumeContext'
import { motion } from 'framer-motion'
import { 
  Plus, Upload, FileText, Download, Trash2, Edit3, 
  Eye, Clock, Star, TrendingUp 
} from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()
  const { resumes, deleteResume } = useResume()
  const [showUploadModal, setShowUploadModal] = useState(false)
  const [uploadTitle, setUploadTitle] = useState('')

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this resume?')) {
      deleteResume(id)
    }
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Resumes</h1>
          <p className="text-gray-500 mt-1">Manage and edit your professional resumes</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-gray-600">Hi, {user?.name || 'User'}</span>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: <FileText size={20} />, label: 'Total Resumes', value: resumes.length, color: 'bg-primary-100 text-primary-600' },
          { icon: <Eye size={20} />, label: 'Total Views', value: '1.2K', color: 'bg-accent-blue/10 text-accent-blue' },
          { icon: <Download size={20} />, label: 'Downloads', value: '48', color: 'bg-accent-purple/10 text-accent-purple' },
          { icon: <Star size={20} />, label: 'Avg. Rating', value: '4.8', color: 'bg-yellow-100 text-yellow-600' },
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="card p-4 flex items-center gap-4"
          >
            <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
              {stat.icon}
            </div>
            <div>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <Link to="/builder">
          <motion.div 
            whileHover={{ y: -5 }}
            className="card p-8 text-center hover:shadow-lg cursor-pointer border-2 border-dashed border-primary-300 hover:border-primary-500"
          >
            <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus size={28} className="text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-1">Create Resume</h3>
            <p className="text-sm text-gray-500">Start from scratch</p>
          </motion.div>
        </Link>

        <motion.div 
          whileHover={{ y: -5 }}
          onClick={() => setShowUploadModal(true)}
          className="card p-8 text-center hover:shadow-lg cursor-pointer border-2 border-dashed border-accent-purple/30 hover:border-accent-purple"
        >
          <div className="w-16 h-16 bg-accent-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <Upload size={28} className="text-accent-purple" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-1">Upload Existing</h3>
          <p className="text-sm text-gray-500">Import your resume</p>
        </motion.div>
      </div>

      {/* Resumes List */}
      {resumes.length > 0 && (
        <div>
          <h2 className="text-xl font-bold text-gray-900 mb-4">Your Resumes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume, i) => (
              <motion.div 
                key={resume.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="card overflow-hidden"
              >
                <div className="bg-gray-100 p-6 aspect-[3/4] flex items-center justify-center">
                  <div className="bg-white rounded-lg shadow-sm p-4 w-full max-w-[200px]">
                    <div className="text-center mb-3">
                      <div className="text-xs font-bold text-gray-800">{resume.personalInfo?.fullName || 'Your Name'}</div>
                      <div className="text-[8px] text-gray-500">{resume.personalInfo?.jobTitle || 'Job Title'}</div>
                    </div>
                    <div className="space-y-1">
                      <div className="h-1 bg-gray-200 rounded w-full"></div>
                      <div className="h-1 bg-gray-200 rounded w-3/4"></div>
                      <div className="h-1 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{resume.title || 'Untitled Resume'}</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-3">
                    <Clock size={14} />
                    {new Date(resume.updatedAt).toLocaleDateString()}
                  </div>
                  <div className="flex gap-2">
                    <Link 
                      to={`/builder/${resume.id}`}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium hover:bg-primary-100 transition-colors"
                    >
                      <Edit3 size={14} /> Edit
                    </Link>
                    <Link 
                      to={`/preview/${resume.id}`}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-gray-100 text-gray-600 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
                    >
                      <Eye size={14} /> Preview
                    </Link>
                    <button 
                      onClick={() => handleDelete(resume.id)}
                      className="px-3 py-2 bg-red-50 text-red-600 rounded-lg text-sm hover:bg-red-100 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-xl p-6 w-full max-w-md"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900">Upload Resume</h3>
              <button 
                onClick={() => setShowUploadModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Resume Title</label>
                <input
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  className="input-field"
                  placeholder="Enter resume title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select resume file</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                  <Upload size={32} className="mx-auto text-gray-400 mb-2" />
                  <p className="text-sm text-gray-500">Upload resume</p>
                  <p className="text-xs text-gray-400 mt-1">PDF, DOCX up to 5MB</p>
                </div>
              </div>

              <button className="w-full bg-primary-600 text-white py-3 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                Upload Resume
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
