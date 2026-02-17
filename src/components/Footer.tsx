export default function Footer() {
  return (
    <footer className="bg-wood-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <svg className="w-7 h-7 text-wood-400" viewBox="0 0 32 32" fill="none">
                <rect x="4" y="6" width="24" height="20" rx="2" stroke="currentColor" strokeWidth="2" />
                <line x1="4" y1="12" x2="28" y2="12" stroke="currentColor" strokeWidth="2" />
                <line x1="4" y1="18" x2="28" y2="18" stroke="currentColor" strokeWidth="2" />
                <line x1="4" y1="24" x2="28" y2="24" stroke="currentColor" strokeWidth="2" />
                <line x1="16" y1="6" x2="16" y2="26" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="font-serif text-lg font-bold text-white tracking-wide">WOODSON</span>
            </div>
            <p className="text-sm text-wood-400/60 leading-relaxed max-w-xs">
              Premium wooden POS displays and trade show shelving. Crafted from solid wood, built to last.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Products</h4>
            <ul className="space-y-2">
              <li><a href="#products" className="text-sm text-wood-400/60 hover:text-wood-300 transition-colors">POS Displays</a></li>
              <li><a href="#products" className="text-sm text-wood-400/60 hover:text-wood-300 transition-colors">Trade Show Shelving</a></li>
              <li><a href="#products" className="text-sm text-wood-400/60 hover:text-wood-300 transition-colors">Retail Systems</a></li>
              <li><a href="#products" className="text-sm text-wood-400/60 hover:text-wood-300 transition-colors">Custom Projects</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Contact</h4>
            <ul className="space-y-2">
              <li className="text-sm text-wood-400/60">info@woodson.pl</li>
              <li className="text-sm text-wood-400/60">woodson.pl</li>
              <li className="text-sm text-wood-400/60">Poland, EU</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-wood-800/40 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-wood-500/50">
            &copy; {new Date().getFullYear()} Woodson. All rights reserved.
          </p>
          <p className="text-sm text-wood-500/50">
            Crafted with care in Poland
          </p>
        </div>
      </div>
    </footer>
  )
}
