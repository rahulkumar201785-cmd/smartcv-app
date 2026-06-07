import { Link } from 'react-router-dom'
import { FileText, Github, Twitter, Linkedin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold text-white">
                resume<span className="text-primary-400">.</span>
              </span>
            </Link>
            <p className="text-sm text-gray-400">
              Create professional resumes with AI-powered assistance. Land your dream job today.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/templates" className="hover:text-primary-400 transition-colors">Templates</Link></li>
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Features</Link></li>
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Pricing</Link></li>
              <li><Link to="/" className="hover:text-primary-400 transition-colors">AI Tools</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/" className="hover:text-primary-400 transition-colors">About</Link></li>
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Blog</Link></li>
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Careers</Link></li>
              <li><Link to="/" className="hover:text-primary-400 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary-400 transition-colors"><Github size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-primary-400 transition-colors"><Linkedin size={20} /></a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-500">
          © 2026 SmartCV. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
