export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-wood-950 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 40px,
              rgba(196, 154, 82, 0.3) 40px,
              rgba(196, 154, 82, 0.3) 41px
            ),
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 200px,
              rgba(196, 154, 82, 0.15) 200px,
              rgba(196, 154, 82, 0.15) 201px
            )`,
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-forest-900/50 text-forest-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6 border border-forest-700/30">
              <span className="w-2 h-2 rounded-full bg-forest-400" />
              100% Solid Wood &bull; Eco-Friendly
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Wooden Displays That{' '}
              <span className="text-wood-400">Outlast</span>{' '}
              the Competition
            </h1>

            <p className="text-lg text-wood-200/80 mb-4 max-w-xl leading-relaxed">
              Stop replacing cardboard POS displays every 2 months. Our custom wooden shelving and trade show displays last{' '}
              <strong className="text-wood-300">30x longer</strong> &mdash; at only 30-40% more cost.
            </p>

            <p className="text-base text-wood-300/70 mb-8 max-w-xl">
              Crafted from solid wood, not plywood. Designed to your exact specifications. Trusted by B2B clients across Europe for over a decade.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 bg-wood-500 hover:bg-wood-400 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
              >
                Request Custom Quote
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a
                href="#products"
                className="inline-flex items-center justify-center gap-2 border border-wood-600 text-wood-300 hover:text-white hover:border-wood-400 font-medium px-8 py-4 rounded-xl text-lg transition-colors"
              >
                See Our Work
              </a>
            </div>

            <div className="mt-12 grid grid-cols-3 gap-6 max-w-md">
              <div>
                <div className="text-2xl font-bold text-wood-400">15+</div>
                <div className="text-sm text-wood-400/60">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-wood-400">500+</div>
                <div className="text-sm text-wood-400/60">Projects Delivered</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-wood-400">98%</div>
                <div className="text-sm text-wood-400/60">Returning Clients</div>
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative">
            <div className="relative w-full aspect-[4/5] rounded-2xl overflow-hidden bg-wood-900/50 border border-wood-700/30">
              {/* Placeholder display illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-48 h-48 text-wood-600 mx-auto mb-4" viewBox="0 0 200 200" fill="none">
                    {/* Shelf structure */}
                    <rect x="30" y="20" width="140" height="170" rx="4" stroke="currentColor" strokeWidth="3" />
                    <line x1="30" y1="60" x2="170" y2="60" stroke="currentColor" strokeWidth="3" />
                    <line x1="30" y1="100" x2="170" y2="100" stroke="currentColor" strokeWidth="3" />
                    <line x1="30" y1="140" x2="170" y2="140" stroke="currentColor" strokeWidth="3" />
                    {/* Products on shelves */}
                    <rect x="50" y="35" width="20" height="22" rx="2" fill="currentColor" opacity="0.3" />
                    <rect x="80" y="30" width="15" height="27" rx="2" fill="currentColor" opacity="0.2" />
                    <rect x="110" y="38" width="25" height="19" rx="2" fill="currentColor" opacity="0.25" />
                    <rect x="45" y="70" width="30" height="27" rx="2" fill="currentColor" opacity="0.2" />
                    <rect x="90" y="75" width="18" height="22" rx="2" fill="currentColor" opacity="0.3" />
                    <rect x="120" y="72" width="22" height="25" rx="2" fill="currentColor" opacity="0.15" />
                    <rect x="55" y="110" width="25" height="27" rx="2" fill="currentColor" opacity="0.25" />
                    <rect x="95" y="115" width="20" height="22" rx="2" fill="currentColor" opacity="0.2" />
                    <rect x="50" y="150" width="35" height="27" rx="2" fill="currentColor" opacity="0.2" />
                    <rect x="100" y="148" width="28" height="29" rx="2" fill="currentColor" opacity="0.15" />
                    {/* Wood grain lines */}
                    <line x1="30" y1="25" x2="30" y2="185" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                    <line x1="170" y1="25" x2="170" y2="185" stroke="currentColor" strokeWidth="1" opacity="0.3" />
                  </svg>
                  <p className="text-wood-500 text-sm font-medium">Custom POS Display</p>
                  <p className="text-wood-600/60 text-xs">Your product images here</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-forest-800/90 backdrop-blur-sm text-white px-6 py-3 rounded-xl border border-forest-600/30">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-forest-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-sm font-medium">100% Eco-Friendly</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
