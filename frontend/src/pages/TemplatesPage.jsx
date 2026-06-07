import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useResume } from '../context/ResumeContext'
import { motion } from 'framer-motion'
import { Check, ArrowRight, Palette } from 'lucide-react'

const templates = [
  {
    id: 'classic',
    name: 'Classic',
    description: 'A clean, traditional resume format with clear sections and professional typography.',
    features: ['Traditional layout', 'Clear sections', 'Professional fonts'],
    color: '#3b82f6',
    preview: 'classic',
  },
  {
    id: 'modern',
    name: 'Modern',
    description: 'Sleek design with strategic use of color and modern font choices.',
    features: ['Color accents', 'Modern fonts', 'Two-column layout'],
    color: '#8b5cf6',
    preview: 'modern',
  },
  {
    id: 'minimal-image',
    name: 'Minimal Image',
    description: 'Minimal design with a single image and clean typography.',
    features: ['Profile photo', 'Clean layout', 'Minimal style'],
    color: '#10b981',
    preview: 'minimal-image',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Ultra-clean design that puts your content front and center.',
    features: ['No distractions', 'Content-focused', 'Elegant spacing'],
    color: '#f59e0b',
    preview: 'minimal',
  },
]

const accentColors = [
  { name: 'Emerald', value: '#10b981' },
  { name: 'Blue', value: '#3b82f6' },
  { name: 'Purple', value: '#8b5cf6' },
  { name: 'Rose', value: '#f43f5e' },
  { name: 'Orange', value: '#f97316' },
  { name: 'Teal', value: '#14b8a6' },
]

export default function TemplatesPage() {
  const { updateResume, currentResume } = useResume()
  const [selectedTemplate, setSelectedTemplate] = useState('classic')
  const [selectedColor, setSelectedColor] = useState('#10b981')

  const handleSelectTemplate = (templateId) => {
    setSelectedTemplate(templateId)
    updateResume({ template: templateId })
  }

  const handleSelectColor = (color) => {
    setSelectedColor(color)
    updateResume({ accentColor: color })
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">Choose Your Template</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Select a template that best represents your professional style. You can customize colors and layout later.
        </p>
      </div>

      {/* Template Tabs */}
      <div className="flex justify-center gap-4 mb-8">
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-50 text-primary-700 font-medium border border-primary-200">
          <Palette size={18} /> Template
        </button>
        <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-500 hover:bg-gray-50 font-medium">
          <Palette size={18} /> Accent
        </button>
      </div>

      {/* Templates Grid */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {templates.map((template, i) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            onClick={() => handleSelectTemplate(template.id)}
            className={`relative rounded-xl border-2 cursor-pointer transition-all overflow-hidden ${
              selectedTemplate === template.id 
                ? 'border-primary-500 shadow-lg shadow-primary-500/20' 
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            {/* Preview */}
            <div className="bg-gray-50 p-6 aspect-[4/3] flex items-center justify-center">
              <div className="bg-white rounded-lg shadow-sm p-4 w-full max-w-[280px]">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gray-200"></div>
                  <div>
                    <div className="text-sm font-bold text-gray-800">Your Name</div>
                    <div className="text-xs text-gray-500">Professional Title</div>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="h-1.5 rounded w-full" style={{ backgroundColor: template.color + '30' }}></div>
                  <div className="h-1.5 bg-gray-200 rounded w-3/4"></div>
                  <div className="h-1.5 bg-gray-200 rounded w-1/2"></div>
                </div>
                <div className="mt-3 pt-2 border-t border-gray-100">
                  <div className="text-xs font-semibold mb-1" style={{ color: template.color }}>EXPERIENCE</div>
                  <div className="h-1 bg-gray-200 rounded w-full"></div>
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="p-4 bg-white">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-900">{template.name}</h3>
                {selectedTemplate === template.id && (
                  <div className="w-6 h-6 rounded-full bg-primary-500 flex items-center justify-center">
                    <Check size={14} className="text-white" />
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-500 mb-3">{template.description}</p>
              <div className="flex flex-wrap gap-2">
                {template.features.map((feature, fi) => (
                  <span key={fi} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Accent Colors */}
      <div className="mb-12">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Accent Color</h3>
        <div className="flex gap-4">
          {accentColors.map((color) => (
            <button
              key={color.value}
              onClick={() => handleSelectColor(color.value)}
              className={`w-12 h-12 rounded-full border-2 transition-all ${
                selectedColor === color.value ? 'border-gray-900 scale-110' : 'border-transparent hover:scale-105'
              }`}
              style={{ backgroundColor: color.value }}
              title={color.name}
            />
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link 
          to="/builder"
          className="inline-flex items-center gap-2 btn-primary text-lg px-8 py-4"
        >
          Start Building <ArrowRight size={20} />
        </Link>
      </div>
    </div>
  )
}
