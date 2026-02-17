const comparisons = [
  {
    label: 'Cardboard POS Display',
    bad: true,
    points: [
      'Lasts 1-2 months in-store',
      'Looks worn and cheap quickly',
      'Ends up in landfill',
      'Needs constant replacement',
      'Only 30% cheaper upfront',
    ],
  },
  {
    label: 'Woodson Solid Wood Display',
    bad: false,
    points: [
      'Lasts 2-3+ years in-store',
      'Premium look that sells products',
      'Sustainable & eco-friendly',
      'One-time investment',
      '30x more durable',
    ],
  },
]

const benefits = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Built to Last',
    description: '30x more durable than cardboard. Your display stays beautiful for years, not weeks.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: '100% Eco-Friendly',
    description: 'Crafted from solid, sustainably sourced wood. No plywood, no MDF, no compromises.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: 'Perfectly Custom',
    description: 'Every display is tailor-made to your product dimensions and brand identity.',
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Smart Investment',
    description: 'Only 30-40% more than cardboard upfront, but saves you thousands in replacements.',
  },
]

export default function WhyWood() {
  return (
    <section id="why-wood" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-wood-950 mb-4">
            Why Choose Solid Wood?
          </h2>
          <p className="text-lg text-wood-700/70 max-w-2xl mx-auto">
            Cardboard displays are disposable. Your brand deserves better.
          </p>
        </div>

        {/* Comparison */}
        <div className="grid md:grid-cols-2 gap-6 mb-20 max-w-4xl mx-auto">
          {comparisons.map((item) => (
            <div
              key={item.label}
              className={`rounded-2xl p-8 ${
                item.bad
                  ? 'bg-red-50 border-2 border-red-200/60'
                  : 'bg-forest-50 border-2 border-forest-300/60'
              }`}
            >
              <div className="flex items-center gap-3 mb-6">
                {item.bad ? (
                  <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7 text-forest-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                )}
                <h3 className={`font-semibold text-lg ${item.bad ? 'text-red-700' : 'text-forest-800'}`}>
                  {item.label}
                </h3>
              </div>
              <ul className="space-y-3">
                {item.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className={`mt-1 ${item.bad ? 'text-red-400' : 'text-forest-500'}`}>
                      {item.bad ? '−' : '+'}
                    </span>
                    <span className={item.bad ? 'text-red-700/80' : 'text-forest-800/80'}>
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Benefits grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div key={benefit.title} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-wood-100 text-wood-600 mb-4">
                {benefit.icon}
              </div>
              <h3 className="font-semibold text-lg text-wood-950 mb-2">{benefit.title}</h3>
              <p className="text-sm text-wood-700/70 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
