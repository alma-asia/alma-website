const customers = [
  {
    title: "Dealers",
    desc: "Resell our products to end customers with competitive trade pricing and full product support.",
    icon: "🏪",
  },
  {
    title: "Installers",
    desc: "Get the right equipment fast. We stock what you need so your project runs on time.",
    icon: "🔧",
  },
  {
    title: "System Integrators",
    desc: "We support complex multi-brand projects with pre-sales technical consultation.",
    icon: "🖥️",
  },
  {
    title: "Sub-Distributors",
    desc: "Expand your portfolio with our brands. Attractive margin and territory support available.",
    icon: "📦",
  },
];

export default function WhoWeServe() {
  return (
    <section id="about" className="py-24 bg-gray-900 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest text-blue-400 uppercase mb-3">Who We Work With</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Built for Trade Professionals</h2>
          <p className="text-gray-400 mt-4 text-lg max-w-xl mx-auto">
            We don't sell to the public. Our focus is entirely on supporting trade partners like you.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {customers.map((c) => (
            <div key={c.title} className="bg-gray-800 rounded-2xl p-8 text-center hover:bg-gray-700 transition-colors">
              <span className="text-4xl">{c.icon}</span>
              <h3 className="text-xl font-semibold text-white mt-4 mb-2">{c.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
