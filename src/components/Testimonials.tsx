const testimonials = [
  {
    quote: "We switched from cardboard displays to Woodson 3 years ago. Not only do they look premium, but we haven't had to replace a single unit. The ROI speaks for itself.",
    author: 'Marketing Director',
    company: 'European FMCG Brand',
    years: '3+ years client',
  },
  {
    quote: "The team understood our vision immediately. They even suggested improvements we hadn't considered &mdash; like reinforcing the hooks for heavier products. True experts.",
    author: 'Brand Manager',
    company: 'Cosmetics Company',
    years: '5+ years client',
  },
  {
    quote: "Our trade show booth stands out every time. The wooden displays get more attention than the products on them! Woodson made our brand unforgettable.",
    author: 'Sales Director',
    company: 'Premium Food & Beverage',
    years: '7+ years client',
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-wood-950 mb-4">
            Trusted by Leading Brands
          </h2>
          <p className="text-lg text-wood-700/70 max-w-2xl mx-auto">
            Our clients keep coming back year after year. That's the best proof of quality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.company}
              className="bg-wood-50 rounded-2xl p-8 border border-wood-200/40"
            >
              <div className="flex gap-1 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-wood-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-wood-800/80 leading-relaxed mb-6 italic" dangerouslySetInnerHTML={{ __html: `"${t.quote}"` }} />

              <div className="border-t border-wood-200/60 pt-4">
                <div className="font-semibold text-wood-950">{t.author}</div>
                <div className="text-sm text-wood-600/70">{t.company}</div>
                <div className="text-xs text-forest-600 font-medium mt-1">{t.years}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-wood-100/60 rounded-2xl p-8 lg:p-12 text-center border border-wood-200/40">
          <div className="grid sm:grid-cols-4 gap-8">
            <div>
              <div className="text-3xl font-bold text-wood-800">15+</div>
              <div className="text-sm text-wood-600/70 mt-1">Years in Business</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-wood-800">12+</div>
              <div className="text-sm text-wood-600/70 mt-1">Countries Served</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-wood-800">98%</div>
              <div className="text-sm text-wood-600/70 mt-1">Client Retention</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-wood-800">30x</div>
              <div className="text-sm text-wood-600/70 mt-1">More Durable</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
