import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { motion } from 'framer-motion'
import { 
  Star, Users, Zap, Shield, BarChart3, FileText, 
  ChevronRight, Play, CheckCircle2, Sparkles, ArrowRight
} from 'lucide-react'

export default function HomePage() {
  const { isAuthenticated } = useAuth()

  const features = [
    {
      icon: <Sparkles className="w-6 h-6 text-accent-purple" />,
      title: 'AI-Powered Content',
      desc: 'Generate professional summaries, experience descriptions, and skill suggestions with AI.',
    },
    {
      icon: <FileText className="w-6 h-6 text-accent-blue" />,
      title: 'Multiple Templates',
      desc: 'Choose from Classic, Modern, Minimal, and Minimal Image templates.',
    },
    {
      icon: <Zap className="w-6 h-6 text-primary-500" />,
      title: 'Real-Time Preview',
      desc: 'See your resume update instantly as you type with live preview.',
    },
    {
      icon: <Shield className="w-6 h-6 text-accent-pink" />,
      title: 'Bank-Grade Security',
      desc: 'Your data is encrypted and secure. We never share your information.',
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-primary-600" />,
      title: 'Real-Time Analytics',
      desc: 'Track your resume views and get insights on job application performance.',
    },
    {
      icon: <Users className="w-6 h-6 text-accent-purple" />,
      title: 'Team Collaboration',
      desc: 'Share and collaborate on resumes with mentors and career coaches.',
    },
  ]

  const steps = [
    { num: '01', title: 'Choose Template', desc: 'Pick from our professionally designed resume templates.' },
    { num: '02', title: 'Fill Details', desc: 'Add your information or let AI generate content for you.' },
    { num: '03', title: 'Customize', desc: 'Adjust colors, fonts, and layout to match your style.' },
    { num: '04', title: 'Download', desc: 'Export as PDF and start applying to your dream jobs.' },
  ]

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-hero min-h-[90vh] flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            {/* Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-4 py-2 rounded-full text-sm font-medium mb-8"
            >
              <span className="bg-primary-600 text-white text-xs px-2 py-0.5 rounded-full">New</span>
              AI Feature Added
            </motion.div>

            {/* Social Proof */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-3 mb-8"
            >
              <div className="flex -space-x-2">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-gray-300 border-2 border-white flex items-center justify-center text-xs font-medium text-gray-600">
                    {String.fromCharCode(64 + i)}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(i => (
                  <Star key={i} className="w-4 h-4 fill-primary-500 text-primary-500" />
                ))}
              </div>
              <span className="text-gray-600 text-sm">Used by 10,000+ users</span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight"
            >
              Land your dream job with
              <br />
              <span className="text-gradient">AI-powered</span> resumes.
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-500 max-w-2xl mx-auto mb-10"
            >
              Create, edit and download professional resumes with AI-powered assistance.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center justify-center gap-4 mb-16"
            >
              <Link to={isAuthenticated ? "/dashboard" : "/login"} className="btn-primary flex items-center gap-2 text-lg">
                Get started <ArrowRight size={20} />
              </Link>
              <button className="btn-secondary flex items-center gap-2 text-lg">
                <Play size={18} /> Try demo
              </button>
            </motion.div>

            {/* Trust Badges */}
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-400 text-sm"
            >
              Trusting by leading brands, including
            </motion.p>
          </div>
        </div>
      </section>

      {/* Build Your Resume Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Build your resume</h2>
            <p className="section-subtitle">
              Our streamlined process helps you create a professional resume in minutes with intelligent AI-powered tools and features.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-gray-100 rounded-2xl p-4 aspect-[3/4] flex items-end justify-center"
                >
                  <div className="bg-white rounded-xl shadow-lg p-4 w-full">
                    <div className="h-2 bg-primary-200 rounded w-3/4 mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -5 }}
                  className="bg-gray-100 rounded-2xl p-4 aspect-[3/4] flex items-end justify-center mt-8"
                >
                  <div className="bg-white rounded-xl shadow-lg p-4 w-full">
                    <div className="h-2 bg-accent-purple/30 rounded w-3/4 mb-2"></div>
                    <div className="h-2 bg-gray-200 rounded w-1/2"></div>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="space-y-6">
              {[
                { icon: <BarChart3 className="w-5 h-5" />, title: 'Real-Time Analytics', desc: 'Get instant insights into your resume performance with live dashboards.', color: 'bg-accent-purple/10 text-accent-purple' },
                { icon: <Shield className="w-5 h-5" />, title: 'Bank-Grade Security', desc: 'End-to-end encryption, 2FA, compliance with GDPR standards.', color: 'bg-primary-100 text-primary-600' },
                { icon: <FileText className="w-5 h-5" />, title: 'Customizable Reports', desc: 'Export professional, audit-ready resume reports for review.', color: 'bg-accent-blue/10 text-accent-blue' },
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center flex-shrink-0`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-gray-500 text-sm">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">How It Works</h2>
            <p className="section-subtitle">Four simple steps to your perfect resume</p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold text-primary-100 mb-4">{step.num}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{step.title}</h3>
                <p className="text-gray-500 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Powerful Features</h2>
            <p className="section-subtitle">Everything you need to create a standout resume</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card p-6 hover:shadow-lg transition-shadow"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Ready to build your resume?
          </h2>
          <p className="text-primary-100 text-lg mb-8">
            Join 10,000+ users who have already created their professional resumes with SmartCV.
          </p>
          <Link to={isAuthenticated ? "/dashboard" : "/login"} className="inline-flex items-center gap-2 bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-primary-50 transition-colors">
            Get Started Free <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  )
}
