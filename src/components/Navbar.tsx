import { useState } from 'react'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-wood-950/95 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <svg className="w-8 h-8 text-wood-400" viewBox="0 0 32 32" fill="none">
              <rect x="4" y="6" width="24" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
              <line x1="4" y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="2" />
              <line x1="4" y1="18" x2="28" y2="18" stroke="currentColor" strokeWidth="2" />
              <line x1="4" y1="24" x2="28" y2="24" stroke="currentColor" strokeWidth="2" />
              <line x1="16" y1="6" x2="16" y2="26" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span className="font-serif text-xl font-bold text-white tracking-wide">WOODSON</span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            <a href="#why-wood" className="text-wood-200 hover:text-white transition-colors text-sm font-medium">
              Why Wood
            </a>
            <a href="#products" className="text-wood-200 hover:text-white transition-colors text-sm font-medium">
              Products
            </a>
            <a href="#process" className="text-wood-200 hover:text-white transition-colors text-sm font-medium">
              Process
            </a>
            <a href="#testimonials" className="text-wood-200 hover:text-white transition-colors text-sm font-medium">
              Clients
            </a>
            <a
              href="#contact"
              className="bg-wood-500 hover:bg-wood-600 text-white px-5 py-2 rounded-lg text-sm font-semibold transition-colors"
            >
              Get a Quote
            </a>
          </div>

          <button
            className="md:hidden text-wood-200 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-wood-950/98 border-t border-wood-800">
          <div className="px-4 py-4 space-y-3">
            <a href="#why-wood" className="block text-wood-200 hover:text-white text-sm" onClick={() => setIsOpen(false)}>Why Wood</a>
            <a href="#products" className="block text-wood-200 hover:text-white text-sm" onClick={() => setIsOpen(false)}>Products</a>
            <a href="#process" className="block text-wood-200 hover:text-white text-sm" onClick={() => setIsOpen(false)}>Process</a>
            <a href="#testimonials" className="block text-wood-200 hover:text-white text-sm" onClick={() => setIsOpen(false)}>Clients</a>
            <a
              href="#contact"
              className="block bg-wood-500 hover:bg-wood-600 text-white px-5 py-2 rounded-lg text-sm font-semibold text-center"
              onClick={() => setIsOpen(false)}
            >
              Get a Quote
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}
