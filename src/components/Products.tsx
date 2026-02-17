const products = [
  {
    title: 'POS Display Stands',
    description: 'Custom point-of-sale displays for retail environments. Built to showcase your products beautifully while withstanding daily use.',
    features: ['Tailored to product dimensions', 'Brand-integrated design', 'Floor or counter versions'],
    color: 'bg-wood-100',
  },
  {
    title: 'Trade Show Shelving',
    description: 'Modular exhibition shelving that travels well and assembles quickly. Make a premium impression at every event.',
    features: ['Easy assembly/disassembly', 'Transport-friendly design', 'Reusable across events'],
    color: 'bg-forest-50',
  },
  {
    title: 'Retail Shelving Systems',
    description: 'In-store wooden shelving that elevates your brand presence. Designed for long-term durability in high-traffic retail.',
    features: ['Heavy load capacity', 'Multiple finish options', 'Adjustable configurations'],
    color: 'bg-wood-50',
  },
  {
    title: 'Brand Experience Displays',
    description: 'Unique, eye-catching display units that tell your brand story. Perfect for showrooms, pop-ups, and flagship stores.',
    features: ['Fully bespoke design', 'Integrated lighting options', 'Premium solid wood finish'],
    color: 'bg-forest-50/50',
  },
]

export default function Products() {
  return (
    <section id="products" className="py-20 lg:py-28 bg-wood-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-wood-950 mb-4">
            What We Create
          </h2>
          <p className="text-lg text-wood-700/70 max-w-2xl mx-auto">
            From initial concept to finished display &mdash; crafted from solid wood, tailored to your exact needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {products.map((product) => (
            <div
              key={product.title}
              className={`${product.color} rounded-2xl p-8 lg:p-10 border border-wood-200/40 hover:border-wood-300/60 transition-colors group`}
            >
              <div className="mb-6">
                <div className="w-full aspect-[16/9] rounded-xl bg-wood-200/30 flex items-center justify-center mb-6 group-hover:bg-wood-200/50 transition-colors">
                  <svg className="w-16 h-16 text-wood-400" viewBox="0 0 64 64" fill="none">
                    <rect x="8" y="8" width="48" height="48" rx="4" stroke="currentColor" strokeWidth="2" />
                    <line x1="8" y1="20" x2="56" y2="20" stroke="currentColor" strokeWidth="2" />
                    <line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" strokeWidth="2" />
                    <line x1="8" y1="44" x2="56" y2="44" stroke="currentColor" strokeWidth="2" />
                    <rect x="16" y="12" width="8" height="6" rx="1" fill="currentColor" opacity="0.2" />
                    <rect x="28" y="24" width="10" height="6" rx="1" fill="currentColor" opacity="0.2" />
                    <rect x="40" y="36" width="8" height="6" rx="1" fill="currentColor" opacity="0.2" />
                  </svg>
                </div>
              </div>

              <h3 className="font-serif text-xl font-bold text-wood-950 mb-3">{product.title}</h3>
              <p className="text-wood-700/70 mb-6 leading-relaxed">{product.description}</p>

              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-sm text-wood-700">
                    <svg className="w-4 h-4 text-forest-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-wood-500 hover:bg-wood-600 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-colors"
          >
            Discuss Your Project
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}
