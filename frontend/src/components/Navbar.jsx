import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Menu, X, FileText, LogOut, User, LayoutDashboard } from 'lucide-react'

export default function Navbar() {
  const { user, logout, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-gray-900">
              resume<span className="text-primary-600">.</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Home
            </Link>
            <Link to="/templates" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Templates
            </Link>
            <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Features
            </Link>
            <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Testimonials
            </Link>
            <Link to="/" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Contact
            </Link>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <Link to="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-primary-600 font-medium transition-colors">
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>
                <span className="text-gray-400">|</span>
                <span className="text-gray-600">Hi, {user?.name || 'User'}</span>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:border-red-300 hover:text-red-600 transition-all"
                >
                  <LogOut size={16} />
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 rounded-lg border border-gray-200 text-gray-600 hover:border-primary-500 hover:text-primary-600 transition-all font-medium">
                  Login
                </Link>
                <Link to="/login?signup=true" className="btn-primary">
                  Get started
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-3">
          <Link to="/" className="block py-2 text-gray-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/templates" className="block py-2 text-gray-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Templates</Link>
          <Link to="/dashboard" className="block py-2 text-gray-600 font-medium" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link>
          {isAuthenticated ? (
            <button onClick={handleLogout} className="block w-full text-left py-2 text-red-600 font-medium">
              Logout
            </button>
          ) : (
            <Link to="/login" className="block py-2 text-primary-600 font-medium" onClick={() => setMobileMenuOpen(false)}>
              Login / Sign Up
            </Link>
          )}
        </div>
      )}
    </nav>
  )
}
