import { useState, type FormEvent } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 lg:py-28 bg-wood-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-wood-950 mb-4">
              Let's Build Something{' '}
              <span className="text-wood-500">Remarkable</span>
            </h2>
            <p className="text-lg text-wood-700/70 mb-8 leading-relaxed">
              Tell us about your project. Whether you have detailed specs or just an idea, we'll work with you to create the perfect display solution.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-wood-200/60 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-wood-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-wood-950">Email Us</div>
                  <div className="text-wood-600/70 text-sm">info@woodson.pl</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-wood-200/60 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-wood-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-wood-950">Website</div>
                  <div className="text-wood-600/70 text-sm">woodson.pl</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-wood-200/60 flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-wood-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="font-medium text-wood-950">Visit Us</div>
                  <div className="text-wood-600/70 text-sm">Poland, EU &bull; Shipping worldwide</div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-6 bg-forest-50 rounded-xl border border-forest-200/40">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-forest-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="font-semibold text-forest-800">Free Consultation</span>
              </div>
              <p className="text-sm text-forest-700/70">
                Every project starts with a free consultation. We'll discuss your needs, suggest solutions, and provide a no-obligation quote.
              </p>
            </div>
          </div>

          <div>
            {submitted ? (
              <div className="bg-white rounded-2xl p-10 border border-wood-200/40 text-center h-full flex flex-col items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-forest-100 flex items-center justify-center mb-6">
                  <svg className="w-8 h-8 text-forest-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="text-2xl font-serif font-bold text-wood-950 mb-2">Thank You!</h3>
                <p className="text-wood-700/70">We'll get back to you within 24 hours with a detailed response.</p>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl p-8 lg:p-10 border border-wood-200/40"
              >
                <h3 className="font-serif text-xl font-bold text-wood-950 mb-6">Request a Quote</h3>

                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm font-medium text-wood-800 mb-1.5">Name *</label>
                      <input
                        type="text"
                        required
                        className="w-full px-4 py-3 rounded-lg border border-wood-200 focus:border-wood-400 focus:ring-2 focus:ring-wood-400/20 outline-none text-sm transition-colors bg-wood-50/50"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-wood-800 mb-1.5">Company</label>
                      <input
                        type="text"
                        className="w-full px-4 py-3 rounded-lg border border-wood-200 focus:border-wood-400 focus:ring-2 focus:ring-wood-400/20 outline-none text-sm transition-colors bg-wood-50/50"
                        placeholder="Company name"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-wood-800 mb-1.5">Email *</label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 rounded-lg border border-wood-200 focus:border-wood-400 focus:ring-2 focus:ring-wood-400/20 outline-none text-sm transition-colors bg-wood-50/50"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-wood-800 mb-1.5">What do you need?</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-wood-200 focus:border-wood-400 focus:ring-2 focus:ring-wood-400/20 outline-none text-sm transition-colors bg-wood-50/50 text-wood-700">
                      <option>POS Display Stand</option>
                      <option>Trade Show Shelving</option>
                      <option>Retail Shelving System</option>
                      <option>Brand Experience Display</option>
                      <option>Custom Project</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-wood-800 mb-1.5">Project Details</label>
                    <textarea
                      rows={4}
                      className="w-full px-4 py-3 rounded-lg border border-wood-200 focus:border-wood-400 focus:ring-2 focus:ring-wood-400/20 outline-none text-sm transition-colors bg-wood-50/50 resize-none"
                      placeholder="Tell us about your project: dimensions, quantity, timeline, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-wood-500 hover:bg-wood-600 text-white font-semibold py-4 rounded-xl text-base transition-colors"
                  >
                    Send Request
                  </button>

                  <p className="text-xs text-wood-500/60 text-center">
                    We typically respond within 24 hours. No spam, ever.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
