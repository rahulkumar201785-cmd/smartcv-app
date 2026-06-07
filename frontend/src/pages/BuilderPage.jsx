import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  ChevronLeft, ChevronRight, Save, Download, Eye, Sparkles,
  Plus, Trash2, GripVertical, Star, Upload, X, Check, Bot,
  User, Mail, Phone, MapPin, Link as LinkIcon, Briefcase,
  GraduationCap, Award, Languages, Folder, Palette, Layout,
  ChevronDown, ChevronUp, Wand2, Lightbulb, Copy, CheckCircle2
} from 'lucide-react'

// AI Summary Generator Component
function AISummaryGenerator({ onGenerate, currentSummary, jobTitle }) {
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [copiedLevel, setCopiedLevel] = useState(null)

  const suggestions = {
    junior: {
      level: 'Junior Level',
      text: `Proven ${jobTitle || 'Professional'} with 1-2 years of experience in developing and deploying applications. Skilled in modern technologies and frameworks. Eager to learn new technologies and contribute to innovative projects with a growth mindset.`,
    },
    mid: {
      level: 'Mid Level',
      text: `Highly skilled ${jobTitle || 'Professional'} with 3+ years of experience in building and maintaining complex applications. Proficient in multiple technologies and frameworks. Passionate about creating user-centric and responsive experiences.`,
    },
    senior: {
      level: 'Senior Level',
      text: `Senior ${jobTitle || 'Professional'} with 6+ years of experience, expertly designing, developing, and deploying high-performance, scalable solutions. Proficient in advanced technologies, consistently delivering complex, user-centric solutions that drive business success and innovation.`,
    },
  }

  const handleGenerate = (level) => {
    setGenerating(true)
    setTimeout(() => {
      onGenerate(suggestions[level].text)
      setGenerating(false)
      setShowSuggestions(false)
    }, 1500)
  }

  const handleCopy = (level) => {
    onGenerate(suggestions[level].text)
    setCopiedLevel(level)
    setTimeout(() => setCopiedLevel(null), 2000)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <button
          onClick={() => setShowSuggestions(!showSuggestions)}
          className="flex items-center gap-2 text-accent-purple font-medium hover:text-accent-purple/80 transition-colors"
        >
          <Sparkles size={16} />
          {generating ? 'Generating...' : 'Generate from AI'}
          {generating && <div className="w-4 h-4 border-2 border-accent-purple border-t-transparent rounded-full animate-spin" />}
        </button>
      </div>

      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="space-y-3"
          >
            <h4 className="font-semibold text-gray-700 text-sm">Suggestions</h4>
            {Object.entries(suggestions).map(([key, { level, text }]) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-accent-purple">{level}</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleCopy(key)}
                      className="text-xs flex items-center gap-1 text-gray-500 hover:text-primary-600 transition-colors"
                    >
                      {copiedLevel === key ? <CheckCircle2 size={12} /> : <Copy size={12} />}
                      {copiedLevel === key ? 'Copied' : 'Use'}
                    </button>
                  </div>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Skill Rating Component
function SkillRating({ skill, onUpdate, onRemove }) {
  const [hoveredStar, setHoveredStar] = useState(0)

  return (
    <div className="flex items-center gap-3 bg-white rounded-lg border border-gray-200 p-3">
      <input
        type="text"
        value={skill.name}
        onChange={(e) => onUpdate({ name: e.target.value })}
        placeholder="Skill name (e.g., React)"
        className="flex-1 text-sm border-none outline-none bg-transparent"
      />
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            onMouseEnter={() => setHoveredStar(star)}
            onMouseLeave={() => setHoveredStar(0)}
            onClick={() => onUpdate({ rating: star })}
            className="transition-transform hover:scale-110"
          >
            <Star
              size={18}
              className={
                star <= (hoveredStar || skill.rating)
                  ? 'fill-amber-400 text-amber-400'
                  : 'text-gray-300'
              }
            />
          </button>
        ))}
      </div>
      <button
        onClick={onRemove}
        className="text-gray-400 hover:text-red-500 transition-colors"
      >
        <Trash2 size={16} />
      </button>
    </div>
  )
}

// Resume Preview Component
function ResumePreview({ resume }) {
  const { 
  personalInfo,
  summary,
  experience,
  education,
  skills,
  projects,
  certifications,
  languages,
  template,
  accentColor
} = resume

  const getTemplateStyles = () => {
    switch (template) {
      case 'modern':
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'border-b-2 pb-4 mb-6',
          name: `text-3xl font-bold mb-1`,
          title: 'text-lg text-gray-600 mb-3',
          section: 'mb-6',
          sectionTitle: `text-lg font-bold uppercase tracking-wider mb-3 pb-1 border-b-2`,
          accent: accentColor,
        }
      case 'minimal-image':
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'flex items-start gap-6 mb-6',
          name: 'text-3xl font-bold mb-1',
          title: 'text-lg text-gray-500 mb-2',
          section: 'mb-5',
          sectionTitle: `text-sm font-bold uppercase tracking-widest mb-3`,
          accent: accentColor,
        }
      case 'minimal':
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'mb-6',
          name: 'text-3xl font-light mb-1',
          title: 'text-base text-gray-500 mb-3',
          section: 'mb-5',
          sectionTitle: `text-sm font-semibold uppercase tracking-wide mb-2 pb-1 border-b`,
          accent: accentColor,
        }
      default: // classic
        return {
          container: 'bg-white p-8 max-w-[210mm] mx-auto',
          header: 'text-center border-b-2 pb-4 mb-6',
          name: 'text-3xl font-bold mb-1',
          title: 'text-lg text-gray-600 mb-2',
          section: 'mb-5',
          sectionTitle: `text-lg font-bold mb-3 pb-1 border-b-2`,
          accent: accentColor,
        }
    }
  }

  const styles = getTemplateStyles()

  const renderContactInfo = () => {
    const items = []
    if (personalInfo.email) items.push({ icon: '✉', text: personalInfo.email })
    if (personalInfo.phone) items.push({ icon: '✆', text: personalInfo.phone })
    if (personalInfo.location) items.push({ icon: '◎', text: personalInfo.location })
    if (personalInfo.linkedin) items.push({ icon: 'in', text: personalInfo.linkedin })
    if (personalInfo.website) items.push({ icon: '🔗', text: personalInfo.website })

    return (
      <div className={`flex flex-wrap gap-3 text-sm text-gray-600 ${template === 'classic' ? 'justify-center' : ''}`}>
        {items.map((item, i) => (
          <span key={i} className="flex items-center gap-1">
            <span style={{ color: accentColor }}>{item.icon}</span> {item.text}
          </span>
        ))}
      </div>
    )
  }

  return (
    <div className={styles.container} style={{ minHeight: '297mm' }}>
      {/* Header */}
      <div className={styles.header} style={{ borderColor: template === 'classic' ? accentColor : undefined }}>
        {template === 'minimal-image' && personalInfo.photo && (
          <img 
            src={personalInfo.photo} 
            alt="Profile" 
            className="w-24 h-24 rounded-full object-cover border-2"
            style={{ borderColor: accentColor }}
          />
        )}
        <div className="flex-1">
          <h1 className={styles.name} style={{ color: template === 'modern' ? accentColor : undefined }}>
            {personalInfo.fullName || 'Your Name'}
          </h1>
          <p className={styles.title}>{personalInfo.jobTitle || 'Professional Title'}</p>
          {renderContactInfo()}
        </div>
      </div>

      {/* Summary */}
      {summary && (
        <div className={styles.section}>
          <h2 
            className={styles.sectionTitle} 
            style={{ 
              color: accentColor, 
              borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined 
            }}
          >
            {template === 'modern' ? 'Professional Summary' : template === 'minimal-image' ? 'Summary' : 'Summary'}
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">{summary}</p>
        </div>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <div className={styles.section}>
          <h2 
            className={styles.sectionTitle}
            style={{ 
              color: accentColor, 
              borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined 
            }}
          >
            {template === 'modern' ? 'Professional Experience' : 'Experience'}
          </h2>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-gray-900">{exp.title}</h3>
                    <p className="text-sm text-gray-600">{exp.company}{exp.location ? `, ${exp.location}` : ''}</p>
                  </div>
                  <span className="text-sm text-gray-500">
                    {exp.startDate} - {exp.endDate || 'Present'}
                  </span>
                </div>
                {exp.description && (
                  <ul className="mt-2 space-y-1">
                    {exp.description.split('\n').map((line, i) => (
                      line.trim() && <li key={i} className="text-sm text-gray-600">
  • {line.trim()}
</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Education */}
      {education.length > 0 && (
        <div className={styles.section}>
          <h2 
            className={styles.sectionTitle}
            style={{ 
              color: accentColor, 
              borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined 
            }}
          >
            Education
          </h2>
          <div className="space-y-3">
            {education.map((edu) => (
              <div key={edu.id} className="flex justify-between">
                <div>
                  <h3 className="font-semibold text-gray-900">{edu.institution}</h3>
                  <p className="text-sm text-gray-600">{edu.degree}{edu.field ? ` in ${edu.field}` : ''}</p>
                </div>
                <span className="text-sm text-gray-500">{edu.startDate} - {edu.endDate}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <div className={styles.section}>
          <h2 
            className={styles.sectionTitle}
            style={{ 
              color: accentColor, 
              borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined 
            }}
          >
            Skills
          </h2>
          <div className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <span 
                key={skill.id} 
                className="px-3 py-1 rounded-full text-sm"
                style={{ 
                  backgroundColor: accentColor + '15', 
                  color: accentColor,
                  border: `1px solid ${accentColor}30`
                }}
              >
                {skill.name} {skill.rating > 0 && `(${skill.rating}/5)`}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Projects */}
      {projects.length > 0 && (
        <div className={styles.section}>
          <h2 
            className={styles.sectionTitle}
            style={{ 
              color: accentColor, 
              borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined 
            }}
          >
            Projects
          </h2>
          <div className="space-y-3">
            {projects.map((proj) => (
              <div key={proj.id}>
                <h3 className="font-semibold text-gray-900">{proj.name}</h3>
                <p className="text-sm text-gray-600">{proj.description}</p>
                {proj.link && <p className="text-sm" style={{ color: accentColor }}>{proj.link}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Certifications */}
      {certifications.length > 0 && (
        <div className={styles.section}>
          <h2 
            className={styles.sectionTitle}
            style={{ 
              color: accentColor, 
              borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined 
            }}
          >
            Certifications
          </h2>
          <div className="space-y-2">
            {certifications.map((cert) => (
              <div key={cert.id} className="flex justify-between">
                <span className="text-sm font-medium text-gray-900">{cert.name}</span>
                <span className="text-sm text-gray-500">{cert.issuer} • {cert.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Languages */}
     {languages && languages.length > 0 && (
  <div className={styles.section}>
    <h2 
      className={styles.sectionTitle}
      style={{ 
        color: accentColor, 
        borderColor: template === 'classic' || template === 'minimal' ? accentColor : undefined 
      }}
    >
      Languages
    </h2>

    <div className="flex flex-wrap gap-3">
      {languages.map((lang) => (
        <span key={lang.id} className="text-sm text-gray-700">
          {lang.name}{" "}
          <span className="text-gray-400">
            ({lang.proficiency})
          </span>
        </span>
      ))}
    </div>
  </div>
)}
    </div>
  )
}

// Main Builder Page
export default function BuilderPage() {
  const { resumeId } = useParams()
  const navigate = useNavigate()
  const { 
    currentResume, updateResume, updatePersonalInfo, 
    addItem, updateItem, removeItem, saveResume, loadResume,
    generateSummary 
  } = useResume()

  const [activeSection, setActiveSection] = useState('personal')
  const [showTemplates, setShowTemplates] = useState(false)
  const [showAccentPicker, setShowAccentPicker] = useState(false)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    if (resumeId) {
      loadResume(resumeId)
    }
  }, [resumeId])

  const sections = [
    { id: 'personal', label: 'Personal Info', icon: <User size={18} /> },
    { id: 'summary', label: 'Summary', icon: <Sparkles size={18} /> },
    { id: 'experience', label: 'Experience', icon: <Briefcase size={18} /> },
    { id: 'education', label: 'Education', icon: <GraduationCap size={18} /> },
    { id: 'skills', label: 'Skills', icon: <Star size={18} /> },
    { id: 'projects', label: 'Projects', icon: <Folder size={18} /> },
    { id: 'certifications', label: 'Certifications', icon: <Award size={18} /> },
    { id: 'languages', label: 'Languages', icon: <Languages size={18} /> },
  ]

  const accentColors = [
    '#10b981', '#3b82f6', '#8b5cf6', '#f43f5e', 
    '#f97316', '#14b8a6', '#06b6d4', '#84cc16'
  ]

  const templates = [
    { id: 'classic', name: 'Classic', desc: 'Clean, traditional format' },
    { id: 'modern', name: 'Modern', desc: 'Sleek with color accents' },
    { id: 'minimal-image', name: 'Minimal Image', desc: 'With profile photo' },
    { id: 'minimal', name: 'Minimal', desc: 'Ultra-clean design' },
  ]

  const handleSave = async () => {
    setSaving(true)
    await new Promise(r => setTimeout(r, 800))
    saveResume()
    setSaving(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => {
        updatePersonalInfo('photo', reader.result)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleDownloadPDF = () => {
    window.print()
  }

  const renderSectionContent = () => {
    switch (activeSection) {
      case 'personal':
        return (
          <div className="space-y-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="relative">
                {currentResume.personalInfo.photo ? (
                  <img 
                    src={currentResume.personalInfo.photo} 
                    alt="Profile" 
                    className="w-20 h-20 rounded-full object-cover border-2 border-gray-200"
                  />
                ) : (
                  <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                    <User size={32} className="text-gray-400" />
                  </div>
                )}
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-1 -right-1 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center hover:bg-primary-700 transition-colors"
                >
                  <Upload size={14} />
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoUpload}
                  className="hidden"
                />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900">Profile Photo</h3>
                <p className="text-sm text-gray-500">Upload a professional photo</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={currentResume.personalInfo.fullName}
                  onChange={(e) => updatePersonalInfo('fullName', e.target.value)}
                  className="input-field"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Job Title *</label>
                <input
                  type="text"
                  value={currentResume.personalInfo.jobTitle}
                  onChange={(e) => updatePersonalInfo('jobTitle', e.target.value)}
                  className="input-field"
                  placeholder="Software Engineer"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                <input
                  type="email"
                  value={currentResume.personalInfo.email}
                  onChange={(e) => updatePersonalInfo('email', e.target.value)}
                  className="input-field"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={currentResume.personalInfo.phone}
                  onChange={(e) => updatePersonalInfo('phone', e.target.value)}
                  className="input-field"
                  placeholder="+1 234 567 890"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                <input
                  type="text"
                  value={currentResume.personalInfo.location}
                  onChange={(e) => updatePersonalInfo('location', e.target.value)}
                  className="input-field"
                  placeholder="New York, NY"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn</label>
                <input
                  type="text"
                  value={currentResume.personalInfo.linkedin}
                  onChange={(e) => updatePersonalInfo('linkedin', e.target.value)}
                  className="input-field"
                  placeholder="linkedin.com/in/johndoe"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Website / Portfolio</label>
                <input
                  type="text"
                  value={currentResume.personalInfo.website}
                  onChange={(e) => updatePersonalInfo('website', e.target.value)}
                  className="input-field"
                  placeholder="www.johndoe.dev"
                />
              </div>
            </div>
          </div>
        )

      case 'summary':
        return (
          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
              </div>
              <AISummaryGenerator 
                onGenerate={(text) => updateResume({ summary: text })}
                currentSummary={currentResume.summary}
                jobTitle={currentResume.personalInfo.jobTitle}
              />
            </div>

            <div>
              <textarea
                value={currentResume.summary}
                onChange={(e) => updateResume({ summary: e.target.value })}
                className="input-field min-h-[150px] resize-y"
                placeholder="Write a compelling summary of your professional background..."
              />
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => {
                  // Save summary logic
                }}
                className="bg-accent-purple text-white px-6 py-2 rounded-lg font-medium hover:bg-accent-purple/90 transition-colors flex items-center gap-2"
              >
                <Save size={16} /> Save
              </button>
            </div>
          </div>
        )

      case 'experience':
        return (
          <div className="space-y-6">
            {currentResume.experience.map((exp) => (
              <motion.div
                key={exp.id}
                layout
                className="bg-white rounded-lg border border-gray-200 p-4 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GripVertical size={16} className="text-gray-400" />
                    <span className="font-medium text-gray-700">Experience</span>
                  </div>
                  <button
                    onClick={() => removeItem('experience', exp.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={exp.title}
                    onChange={(e) => updateItem('experience', exp.id, { title: e.target.value })}
                    className="input-field"
                    placeholder="Job Title"
                  />
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateItem('experience', exp.id, { company: e.target.value })}
                    className="input-field"
                    placeholder="Company Name"
                  />
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => updateItem('experience', exp.id, { location: e.target.value })}
                    className="input-field"
                    placeholder="Location"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) => updateItem('experience', exp.id, { startDate: e.target.value })}
                      className="input-field"
                      placeholder="Start Date"
                    />
                    <input
                      type="text"
                      value={exp.endDate}
                      onChange={(e) => updateItem('experience', exp.id, { endDate: e.target.value })}
                      className="input-field"
                      placeholder="End Date"
                    />
                  </div>
                </div>
                <textarea
                  value={exp.description}
                  onChange={(e) => updateItem('experience', exp.id, { description: e.target.value })}
                  className="input-field min-h-[100px] resize-y"
                  placeholder="Describe your responsibilities and achievements..."
                />
              </motion.div>
            ))}
            <button
              onClick={() => addItem('experience', { title: '', company: '', location: '', startDate: '', endDate: '', description: '' })}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-400 hover:text-primary-600 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Experience
            </button>
          </div>
        )

      case 'education':
        return (
          <div className="space-y-6">
            {currentResume.education.map((edu) => (
              <motion.div
                key={edu.id}
                layout
                className="bg-white rounded-lg border border-gray-200 p-4 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <GripVertical size={16} className="text-gray-400" />
                    <span className="font-medium text-gray-700">Education</span>
                  </div>
                  <button
                    onClick={() => removeItem('education', edu.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateItem('education', edu.id, { institution: e.target.value })}
                    className="input-field"
                    placeholder="Institution"
                  />
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateItem('education', edu.id, { degree: e.target.value })}
                    className="input-field"
                    placeholder="Degree (e.g., Bachelor of Science)"
                  />
                  <input
                    type="text"
                    value={edu.field}
                    onChange={(e) => updateItem('education', edu.id, { field: e.target.value })}
                    className="input-field"
                    placeholder="Field of Study"
                  />
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={edu.startDate}
                      onChange={(e) => updateItem('education', edu.id, { startDate: e.target.value })}
                      className="input-field"
                      placeholder="Start Date"
                    />
                    <input
                      type="text"
                      value={edu.endDate}
                      onChange={(e) => updateItem('education', edu.id, { endDate: e.target.value })}
                      className="input-field"
                      placeholder="End Date"
                    />
                  </div>
                </div>
              </motion.div>
            ))}
            <button
              onClick={() => addItem('education', { institution: '', degree: '', field: '', startDate: '', endDate: '' })}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-400 hover:text-primary-600 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Education
            </button>
          </div>
        )

      case 'skills':
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">Skills</h3>
              <p className="text-sm text-gray-500 mb-4">Add your top professional key skills with ratings</p>
            </div>

            <div className="space-y-3">
              {currentResume.skills.map((skill) => (
                <SkillRating
                  key={skill.id}
                  skill={skill}
                  onUpdate={(updates) => updateItem('skills', skill.id, updates)}
                  onRemove={() => removeItem('skills', skill.id)}
                />
              ))}
            </div>

            <button
              onClick={() => addItem('skills', { name: '', rating: 0 })}
              className="flex items-center gap-2 text-accent-purple font-medium hover:text-accent-purple/80 transition-colors"
            >
              <Plus size={16} /> Add More Skill
            </button>

            <div className="flex justify-end">
              <button
                onClick={handleSave}
                className="bg-accent-purple text-white px-6 py-2 rounded-lg font-medium hover:bg-accent-purple/90 transition-colors flex items-center gap-2"
              >
                <Save size={16} /> Save
              </button>
            </div>
          </div>
        )

      case 'projects':
        return (
          <div className="space-y-6">
            {currentResume.projects.map((proj) => (
              <motion.div
                key={proj.id}
                layout
                className="bg-white rounded-lg border border-gray-200 p-4 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">Project</span>
                  <button
                    onClick={() => removeItem('projects', proj.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <input
                  type="text"
                  value={proj.name}
                  onChange={(e) => updateItem('projects', proj.id, { name: e.target.value })}
                  className="input-field"
                  placeholder="Project Name"
                />
                <textarea
                  value={proj.description}
                  onChange={(e) => updateItem('projects', proj.id, { description: e.target.value })}
                  className="input-field min-h-[80px] resize-y"
                  placeholder="Project description..."
                />
                <input
                  type="text"
                  value={proj.link}
                  onChange={(e) => updateItem('projects', proj.id, { link: e.target.value })}
                  className="input-field"
                  placeholder="Project Link"
                />
              </motion.div>
            ))}
            <button
              onClick={() => addItem('projects', { name: '', description: '', link: '' })}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-400 hover:text-primary-600 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Project
            </button>
          </div>
        )

      case 'certifications':
        return (
          <div className="space-y-6">
            {currentResume.certifications.map((cert) => (
              <motion.div
                key={cert.id}
                layout
                className="bg-white rounded-lg border border-gray-200 p-4 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">Certification</span>
                  <button
                    onClick={() => removeItem('certifications', cert.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input
                    type="text"
                    value={cert.name}
                    onChange={(e) => updateItem('certifications', cert.id, { name: e.target.value })}
                    className="input-field"
                    placeholder="Certification Name"
                  />
                  <input
                    type="text"
                    value={cert.issuer}
                    onChange={(e) => updateItem('certifications', cert.id, { issuer: e.target.value })}
                    className="input-field"
                    placeholder="Issuing Organization"
                  />
                  <input
                    type="text"
                    value={cert.date}
                    onChange={(e) => updateItem('certifications', cert.id, { date: e.target.value })}
                    className="input-field"
                    placeholder="Date (e.g., Jan 2024)"
                  />
                </div>
              </motion.div>
            ))}
            <button
              onClick={() => addItem('certifications', { name: '', issuer: '', date: '' })}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-400 hover:text-primary-600 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Certification
            </button>
          </div>
        )

      case 'languages':
        return (
          <div className="space-y-6">
            {currentResume.languages.map((lang) => (
              <motion.div
                key={lang.id}
                layout
                className="bg-white rounded-lg border border-gray-200 p-4 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700">Language</span>
                  <button
                    onClick={() => removeItem('languages', lang.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    value={lang.name}
                    onChange={(e) => updateItem('languages', lang.id, { name: e.target.value })}
                    className="input-field"
                    placeholder="Language (e.g., English)"
                  />
                  <select
                    value={lang.proficiency}
                    onChange={(e) => updateItem('languages', lang.id, { proficiency: e.target.value })}
                    className="input-field"
                  >
                    <option value="">Select Proficiency</option>
                    <option value="Native">Native</option>
                    <option value="Fluent">Fluent</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Basic">Basic</option>
                  </select>
                </div>
              </motion.div>
            ))}
            <button
              onClick={() => addItem('languages', { name: '', proficiency: '' })}
              className="w-full py-3 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-primary-400 hover:text-primary-600 transition-all flex items-center justify-center gap-2"
            >
              <Plus size={18} /> Add Language
            </button>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-4">
              <Link to="/dashboard" className="text-gray-500 hover:text-gray-700 flex items-center gap-1">
                <ChevronLeft size={18} /> Back to Dashboard
              </Link>
            </div>
            <div className="flex items-center gap-3">
              {/* Template Selector */}
              <div className="relative">
                <button
                  onClick={() => { setShowTemplates(!showTemplates); setShowAccentPicker(false) }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    showTemplates ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Layout size={16} /> Template
                </button>
                <AnimatePresence>
                  {showTemplates && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-200 p-3 z-50"
                    >
                      {templates.map((t) => (
                        <button
                          key={t.id}
                          onClick={() => { updateResume({ template: t.id }); setShowTemplates(false) }}
                          className={`w-full text-left p-3 rounded-lg mb-2 last:mb-0 transition-colors ${
                            currentResume.template === t.id ? 'bg-primary-50 border border-primary-200' : 'hover:bg-gray-50'
                          }`}
                        >
                          <div className="font-medium text-sm text-gray-900">{t.name}</div>
                          <div className="text-xs text-gray-500">{t.desc}</div>
                          {currentResume.template === t.id && (
                            <Check size={14} className="text-primary-600 float-right -mt-4" />
                          )}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Accent Color */}
              <div className="relative">
                <button
                  onClick={() => { setShowAccentPicker(!showAccentPicker); setShowTemplates(false) }}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    showAccentPicker ? 'bg-primary-50 text-primary-700' : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Palette size={16} /> Accent
                </button>
                <AnimatePresence>
                  {showAccentPicker && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className="absolute top-full right-0 mt-2 bg-white rounded-xl shadow-lg border border-gray-200 p-3 z-50"
                    >
                      <div className="grid grid-cols-4 gap-2">
                        {accentColors.map((color) => (
                          <button
                            key={color}
                            onClick={() => { updateResume({ accentColor: color }); setShowAccentPicker(false) }}
                            className={`w-8 h-8 rounded-full transition-transform hover:scale-110 ${
                              currentResume.accentColor === color ? 'ring-2 ring-offset-2 ring-gray-900' : ''
                            }`}
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="w-px h-6 bg-gray-200" />

              <button
                onClick={handleSave}
                disabled={saving}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  saved 
                    ? 'bg-green-100 text-green-700' 
                    : 'bg-primary-600 text-white hover:bg-primary-700'
                }`}
              >
                {saving ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : saved ? (
                  <><Check size={16} /> Saved</>
                ) : (
                  <><Save size={16} /> Save</>
                )}
              </button>

              <button
                onClick={handleDownloadPDF}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-gray-900 text-white hover:bg-gray-800 transition-colors"
              >
                <Download size={16} /> Download
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Panel - Editor */}
          <div className="space-y-4">
            {/* Section Tabs */}
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="flex overflow-x-auto scrollbar-hide">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
                      activeSection === section.id
                        ? 'text-primary-600 border-b-2 border-primary-600 bg-primary-50/50'
                        : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                    }`}
                  >
                    {section.icon}
                    {section.label}
                  </button>
                ))}
              </div>
              <div className="p-6">
                {renderSectionContent()}
              </div>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
              <div className="bg-gray-100 px-4 py-2 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-600">Live Preview</span>
                <div className="flex gap-1">
                  <div className="w-2 h-2 rounded-full bg-red-400" />
                  <div className="w-2 h-2 rounded-full bg-yellow-400" />
                  <div className="w-2 h-2 rounded-full bg-green-400" />
                </div>
              </div>
              <div className="overflow-auto max-h-[calc(100vh-200px)] bg-gray-100 p-4">
                <div className="bg-white shadow-lg">
                  <ResumePreview resume={currentResume} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
