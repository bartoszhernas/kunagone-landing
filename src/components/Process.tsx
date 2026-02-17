const steps = [
  {
    number: '01',
    title: 'Share Your Vision',
    description: 'Tell us about your brand, products, and display needs. Share dimensions, sketches, or just an idea &mdash; we work with it all.',
  },
  {
    number: '02',
    title: 'Design & Consultation',
    description: 'Our team creates detailed designs tailored to your specifications. We advise on materials, construction, and practical considerations.',
  },
  {
    number: '03',
    title: 'Craftsmanship',
    description: 'Your display is handcrafted from solid wood in our workshop. Every detail is carefully executed to match your vision.',
  },
  {
    number: '04',
    title: 'Delivery & Delight',
    description: 'We deliver your finished display ready to use. Watch your vision come to life &mdash; exactly as you imagined, or even better.',
  },
]

export default function Process() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-wood-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            How We Work
          </h2>
          <p className="text-lg text-wood-300/70 max-w-2xl mx-auto">
            You design, we create. From concept to delivery, every step is collaborative and transparent.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-px bg-wood-700/30" />
              )}
              <div className="bg-wood-900/50 rounded-2xl p-8 border border-wood-700/20 hover:border-wood-600/40 transition-colors h-full">
                <span className="text-3xl font-bold text-wood-500/40 font-serif">{step.number}</span>
                <h3 className="text-lg font-semibold text-white mt-4 mb-3">{step.title}</h3>
                <p className="text-sm text-wood-300/60 leading-relaxed" dangerouslySetInnerHTML={{ __html: step.description }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
