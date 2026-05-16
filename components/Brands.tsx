const brands = [
  { name: "UNV", desc: "IP Cameras & NVR" },
  { name: "DAHUA", desc: "Surveillance Systems" },
  { name: "Ruijie Reyee", desc: "Networking Solutions" },
  { name: "SPON", desc: "PA & Intercom Systems" },
  { name: "ZKTeco", desc: "Access Control & Biometrics" },
  { name: "CyberPower", desc: "UPS & Power Protection" },
];

export default function Brands() {
  return (
    <section id="brands" className="py-24 bg-gray-50 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-sm font-semibold tracking-widest text-blue-600 uppercase mb-3">Authorised Brands</p>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            Brands We Carry
          </h2>
          <p className="text-gray-500 mt-4 text-lg">
            We are the official distributor for these industry-leading brands in Malaysia.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {brands.map((b) => (
            <div
              key={b.name}
              className="bg-white rounded-2xl p-8 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <span className="text-2xl font-black text-gray-700">{b.name[0]}</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900">{b.name}</h3>
              <p className="text-sm text-gray-500 mt-1">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
