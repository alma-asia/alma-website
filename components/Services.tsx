const services = [
  {
    icon: "📷",
    title: "CCTV & Surveillance",
    desc: "IP cameras, NVRs, and full surveillance systems for commercial and industrial use. Brands: UNV, DAHUA.",
  },
  {
    icon: "🌐",
    title: "Networking",
    desc: "Routers, switches, Wi-Fi access points, and structured cabling solutions. Brand: Ruijie Reyee.",
  },
  {
    icon: "🔐",
    title: "Access Control",
    desc: "Biometric scanners, card readers, turnstiles, and door access systems. Brand: ZKTeco.",
  },
  {
    icon: "📢",
    title: "Public Address (PA)",
    desc: "Intercom and PA systems for offices, schools, and facilities. Brand: SPON.",
  },
  {
    icon: "⚡",
    title: "UPS & Power",
    desc: "Uninterruptible power supplies to protect your equipment from power failure. Brand: CyberPower.",
  },
  {
    icon: "🤝",
    title: "Trade Support",
    desc: "Technical support, pre-sales consultation, and after-sales assistance for our trade partners.",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">What We Offer</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">Products & Services</h2>
          <p className="text-gray-500 mt-4 text-lg max-w-xl mx-auto">
            Everything your business needs for ELV systems — sourced, stocked, and delivered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title} className="bg-gray-50 rounded-2xl p-8 hover:bg-gray-100 transition-colors">
              <span className="text-4xl">{s.icon}</span>
              <h3 className="text-xl font-semibold text-gray-900 mt-4 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
