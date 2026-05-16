const reviews = [
  {
    name: "Ahmad Faizal",
    role: "CCTV Installer, Selangor",
    text: "ALMA is my go-to supplier. Stock is always ready and the team is very responsive. Never had to delay a project because of stock.",
  },
  {
    name: "Steven Lim",
    role: "System Integrator, Kuala Lumpur",
    text: "Their technical support before the sale is really helpful. They understand the project requirements and recommend the right products.",
  },
  {
    name: "Encik Razali",
    role: "Security Dealer, Johor Bahru",
    text: "We've been working with ALMA for 5 years. Honest pricing, genuine products, and they always back us up when there are warranty issues.",
  },
  {
    name: "Jenny Tan",
    role: "Sub-Distributor, Penang",
    text: "Expanding my business through ALMA was the right decision. Their support and brand lineup is exactly what my customers need.",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">Testimonials</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">What Our Partners Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((r) => (
            <div key={r.name} className="bg-gray-50 rounded-2xl p-8">
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 leading-relaxed mb-6">"{r.text}"</p>
              <div>
                <p className="font-semibold text-gray-900">{r.name}</p>
                <p className="text-sm text-gray-400">{r.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
